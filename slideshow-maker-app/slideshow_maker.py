"""Slideshow Maker: turn a zip of images and videos into a PowerPoint (.pptx).

Run with a GUI:      python slideshow_maker.py
Drop a zip on the exe, or:  python slideshow_maker.py photos.zip [out.pptx]
Everything happens on this computer; nothing is uploaded.
"""
import io
import os
import re
import sys
import tempfile
import time
import urllib.parse
import urllib.request
import zipfile
from dataclasses import dataclass, field

from PIL import Image, ImageOps
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.opc.constants import RELATIONSHIP_TYPE as RT
from pptx.oxml import parse_xml
from pptx.oxml.ns import nsdecls
from pptx.util import Emu, Inches, Pt

try:  # modern Windows 11-style look; the app still works with plain Tk if this is missing
    import sv_ttk
except Exception:
    sv_ttk = None

try:  # iPhone HEIC photos, if the optional package is present
    import pillow_heif
    pillow_heif.register_heif_opener()
    HEIC = {".heic", ".heif"}
except Exception:
    HEIC = set()

IMAGE_EXT = {".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp", ".tif", ".tiff"} | HEIC
VIDEO_EXT = {".mp4", ".m4v", ".mov", ".wmv", ".avi", ".mpg", ".mpeg"}
MIME = {".mov": "video/quicktime", ".wmv": "video/x-ms-wmv", ".avi": "video/x-msvideo",
        ".mpg": "video/mpeg", ".mpeg": "video/mpeg"}
MAX_ZIP_MEMBER = 2 * 1024 ** 3  # refuse single files over 2 GB


@dataclass
class Options:
    title: str = ""
    title_slide: bool = True
    order: str = "name"          # name | date | zip
    fit: str = "contain"         # contain | cover
    widescreen: bool = True
    background: str = "000000"   # hex RGB
    max_px: int = 2560           # 0 = keep original size
    captions: bool = False
    notes: bool = False
    include: object = None       # optional set of zip member names to use (None = all)
    extras: object = None        # extra items: [("file", path) | ("url", link)]
    extras_first: bool = False   # put the extra items before the zip's files
    section_slides: bool = False  # add a heading slide before each section
    youtube_embed: bool = True    # YouTube links play inside the slide (else: click to open)
    accent: str = "FF8C3A"        # accent colour of the slides the app adds (hex RGB)


@dataclass
class Section:
    """One part of the deck, e.g. Announcements or Worship.
    sources, in order: ("zip", path, include_names_or_None) | ("file", path) | ("url", link)"""
    name: str = ""
    sources: list = field(default_factory=list)


def natural_key(s):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", s)]


def list_media(zf, order="name"):
    """Return [(kind, ZipInfo)] for supported files, skipping junk entries."""
    found = []
    for idx, info in enumerate(zf.infolist()):
        name = info.filename
        base = os.path.basename(name)
        if info.is_dir() or not base or base.startswith(".") or "__MACOSX/" in name:
            continue
        ext = os.path.splitext(base)[1].lower()
        kind = "image" if ext in IMAGE_EXT else "video" if ext in VIDEO_EXT else None
        if kind:
            found.append((kind, info, idx))
    if order == "date":
        found.sort(key=lambda t: (t[1].date_time, natural_key(t[1].filename)))
    elif order == "zip":
        found.sort(key=lambda t: t[2])
    else:
        found.sort(key=lambda t: natural_key(t[1].filename))
    return [(k, i) for k, i, _ in found]


def fit_box(w, h, bw, bh, mode="contain"):
    r, br = w / h, bw / bh
    if (mode == "contain") == (r > br):
        pw, ph = bw, bw / r
    else:
        pw, ph = bh * r, bh
    return pw, ph


def prep_image(data, opts, box_ratio):
    """Return (jpeg/png bytes, w, h) ready to place, honouring EXIF rotation."""
    img = Image.open(io.BytesIO(data))
    img = ImageOps.exif_transpose(img)
    has_alpha = img.mode in ("RGBA", "LA", "P") and "transparency" in img.info or img.mode in ("RGBA", "LA")
    img = img.convert("RGBA" if has_alpha else "RGB")
    if opts.fit == "cover":  # crop to the slide box so nothing is stretched
        w, h = img.size
        if w / h > box_ratio:
            nw = int(h * box_ratio); x = (w - nw) // 2; img = img.crop((x, 0, x + nw, h))
        else:
            nh = int(w / box_ratio); y = (h - nh) // 2; img = img.crop((0, y, w, y + nh))
    if opts.max_px and max(img.size) > opts.max_px:
        s = opts.max_px / max(img.size)
        img = img.resize((max(1, round(img.width * s)), max(1, round(img.height * s))), Image.LANCZOS)
    buf = io.BytesIO()
    if has_alpha:
        img.save(buf, "PNG")
    else:
        img.save(buf, "JPEG", quality=90)
    return buf.getvalue(), img.width, img.height


def video_info(path):
    """Return (width, height, poster_jpeg_bytes) using OpenCV."""
    import cv2
    cap = cv2.VideoCapture(path)
    try:
        if not cap.isOpened():
            raise ValueError("cannot open video")
        w, h = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)), int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
        n = cap.get(cv2.CAP_PROP_FRAME_COUNT) or 0
        if n > 30:
            cap.set(cv2.CAP_PROP_POS_FRAMES, min(n // 10, 60))
        ok, frame = cap.read()
        if not ok:
            raise ValueError("cannot read a frame")
        ok, enc = cv2.imencode(".jpg", frame, [cv2.IMWRITE_JPEG_QUALITY, 85])
        return w or frame.shape[1], h or frame.shape[0], enc.tobytes()
    finally:
        cap.release()


# ------------------------------------------------- locations / Dropbox
def config_dir():
    base = os.environ.get("APPDATA") or os.path.join(os.path.expanduser("~"), ".config")
    return os.path.join(base, "SlideshowMaker")


def locations_file():
    return os.path.join(config_dir(), "locations.txt")


def parse_locations(text):
    """One location per line: 'Cape Town | https://www.dropbox.com/...'. '=' also works.
    Returns [(name, url)]; blank lines, '#' comments and lines without a link are ignored."""
    out = []
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        m = re.match(r"^(.*?)\s*[|=]\s*(https?://\S+)\s*$", line)
        if m and m.group(1):
            out.append((m.group(1).strip(), m.group(2)))
    return out


def load_locations_text():
    try:
        with open(locations_file(), encoding="utf-8") as f:
            return f.read()
    except OSError:
        return ""


def save_locations_text(text):
    os.makedirs(config_dir(), exist_ok=True)
    with open(locations_file(), "w", encoding="utf-8") as f:
        f.write(text)


def dropbox_zip_url(url):
    """Turn a Dropbox shared-folder link into one that downloads the folder as a zip."""
    p = urllib.parse.urlparse(url.strip())
    if not (p.hostname or "").lower().endswith("dropbox.com"):
        raise ValueError("That is not a dropbox.com link.")
    q = [(k, v) for k, v in urllib.parse.parse_qsl(p.query, keep_blank_values=True) if k != "dl"]
    q.append(("dl", "1"))
    return urllib.parse.urlunparse(p._replace(query=urllib.parse.urlencode(q)))


MAX_DOWNLOAD = 1024 ** 3  # refuse single downloads over 1 GB


def download_file(url, dest, progress=None, max_bytes=MAX_DOWNLOAD):
    """Download an http(s) url to dest."""
    _download(url, dest, progress, max_bytes)
    return dest


def _download(url, dest, progress=None, max_bytes=MAX_DOWNLOAD):
    """Download url to dest and return the response headers."""
    if urllib.parse.urlparse(url).scheme not in ("http", "https"):
        raise ValueError("Only http and https links are supported.")
    req = urllib.request.Request(url, headers={"User-Agent": "SlideshowMaker/1.0"})
    with urllib.request.urlopen(req, timeout=60) as r, open(dest, "wb") as f:
        total = int(r.headers.get("Content-Length") or 0)
        if max_bytes and total > max_bytes:
            raise ValueError(f"file is too large ({total // 1048576} MB)")
        done = 0
        while True:
            chunk = r.read(1 << 20)
            if not chunk:
                break
            done += len(chunk)
            if max_bytes and done > max_bytes:
                raise ValueError("file is too large")
            f.write(chunk)
            if progress:
                progress(done, total)
        return r.headers


def header_filename(headers):
    """File name from a Content-Disposition header, or None."""
    cd = headers.get("Content-Disposition") or ""
    m = re.search(r"filename\*\s*=\s*[\w-]+'[^']*'([^;]+)", cd, re.I)
    if m:
        return os.path.basename(urllib.parse.unquote(m.group(1).strip().strip('"')))
    m = re.search(r'filename\s*=\s*"?([^";]+)"?', cd, re.I)
    return os.path.basename(m.group(1).strip()) if m else None


def safe_name(name):
    name = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", os.path.basename(name or "")).strip(" .")
    return name or "download"


def download_dropbox(url, dest_dir, progress=None, check_host=True):
    """Download a Dropbox link that may be a folder (comes as a zip) or one file.
    Returns ("zip", path) for a folder, or ("file", path) for a single video/image."""
    if check_host:
        url = dropbox_zip_url(url)
    os.makedirs(dest_dir, exist_ok=True)
    part = os.path.join(dest_dir, "download.part")
    headers = _download(url, part, progress, max_bytes=4 * 1024 ** 3)
    name = safe_name(header_filename(headers) or urllib.parse.unquote(os.path.basename(urllib.parse.urlparse(url).path)))
    ext = os.path.splitext(name)[1].lower()
    if ext in IMAGE_EXT or ext in VIDEO_EXT:
        final = os.path.join(dest_dir, name)
        os.replace(part, final)
        return "file", final
    if zipfile.is_zipfile(part):
        final = os.path.join(dest_dir, "folder.zip")
        os.replace(part, final)
        return "zip", final
    os.remove(part)
    raise ValueError("That link is not a folder, or a video or image file this app supports"
                     + (f" ({ext})." if ext else ". Check that it is a public shared link."))


def download_zip(url, dest, progress=None, check_host=True):
    """Download a Dropbox folder (or any zip link) to dest and check it really is a zip."""
    if check_host:
        url = dropbox_zip_url(url)
    download_file(url, dest, progress, max_bytes=0)
    if not zipfile.is_zipfile(dest):
        raise ValueError("Dropbox did not send a zip. The folder may be too large to download "
                         "as one file, or the link may not be a public shared folder.")
    return dest


# ------------------------------------------------- links (YouTube and others)
_YT = re.compile(r"(?:youtu\.be/|youtube\.com/(?:watch\?(?:[^#]*&)?v=|shorts/|embed/|live/))([\w-]{11})", re.I)


def youtube_id(url):
    m = _YT.search(url)
    return m.group(1) if m else None


def youtube_playlist(url):
    """True for a YouTube playlist link (…/playlist?list=… or a watch link carrying list=…)."""
    p = urllib.parse.urlparse(url)
    host = (p.hostname or "").lower()
    return host.endswith("youtube.com") and "list" in urllib.parse.parse_qs(p.query)


def url_media_kind(url):
    """'image' / 'video' when the link points straight at such a file, else None."""
    ext = os.path.splitext(urllib.parse.urlparse(url).path)[1].lower()
    return "image" if ext in IMAGE_EXT else "video" if ext in VIDEO_EXT else None


def _fetch(url, limit=5 * 1024 * 1024):
    req = urllib.request.Request(url, headers={"User-Agent": "SlideshowMaker/1.0"})
    with urllib.request.urlopen(req, timeout=10) as r:
        return r.read(limit)


def fetch_link_info(url):
    """Best-effort title and thumbnail for a link. Never raises; missing parts are None."""
    import json
    title, thumb = None, None
    vid = youtube_id(url)
    playlist = youtube_playlist(url)
    thumb_url = None
    if vid or playlist:
        try:
            info = json.loads(_fetch("https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(url, safe="")))
            title, thumb_url = info.get("title"), info.get("thumbnail_url")
        except Exception:
            pass
        if not thumb_url and vid:
            thumb_url = f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg"
    if thumb_url:
        try:
            thumb = _fetch(thumb_url)
        except Exception:
            thumb = None
    if not title:
        title = "YouTube playlist" if playlist and not vid else (urllib.parse.urlparse(url).hostname or url)
    return {"title": title, "thumb": thumb}


def describe_media(zip_path, order="name"):
    """[(member_name, kind, size_bytes)] for the picker list."""
    with zipfile.ZipFile(zip_path) as zf:
        return [(i.filename, k, i.file_size) for k, i in list_media(zf, order)]


def quality_unticks(names, prefer):
    """Names to untick when preferring 'HQ' or 'LQ' versions. Only files that carry the
    opposite marker as a separate word (e.g. 'Timer HQ.mp4', 'timer_lq.mp4') are affected."""
    other = "lq" if prefer.lower() == "hq" else "hq"
    pat = re.compile(r"(?<![a-z])" + other + r"(?![a-z])", re.I)
    return {n for n in names if pat.search(os.path.basename(n))}


def youtube_embed_url(url):
    """The player address PowerPoint's 'Online Video' uses, or None if this is not YouTube."""
    p = urllib.parse.urlparse(url)
    vid = youtube_id(url)
    lst = (urllib.parse.parse_qs(p.query).get("list") or [None])[0] if youtube_playlist(url) else None
    if not vid and not lst:
        return None
    base = f"https://www.youtube.com/embed/{vid}" if vid else "https://www.youtube.com/embed/videoseries"
    params = ([f"list={urllib.parse.quote(lst)}"] if lst else []) + ["feature=oembed"]
    return base + "?" + "&".join(params)


def make_poster(thumb):
    """16:9 JPEG for the video's cover: the thumbnail (black bars trimmed) or a plain play button."""
    img = None
    if thumb:
        try:
            img = Image.open(io.BytesIO(thumb)).convert("RGB")
            ratio = img.width / img.height
            if abs(ratio - 4 / 3) < 0.03:  # YouTube pads 16:9 thumbnails to 4:3
                nh = round(img.width * 9 / 16); y = (img.height - nh) // 2
                img = img.crop((0, y, img.width, y + nh))
            elif abs(ratio - 16 / 9) > 0.05:  # e.g. square album art from YouTube Music: centre it on 16:9
                cw, ch = 1280, 720
                scale = min(cw / img.width, ch / img.height)
                art = img.resize((max(1, round(img.width * scale)), max(1, round(img.height * scale))), Image.LANCZOS)
                canvas = Image.new("RGB", (cw, ch), (0, 0, 0))
                canvas.paste(art, ((cw - art.width) // 2, (ch - art.height) // 2))
                img = canvas
        except Exception:
            img = None
    if img is None:
        from PIL import ImageDraw
        img = Image.new("RGB", (1280, 720), (24, 24, 28))
        ImageDraw.Draw(img).polygon([(560, 290), (560, 430), (700, 360)], fill=(255, 255, 255))
    buf = io.BytesIO(); img.save(buf, "JPEG", quality=88)
    return buf.getvalue()


def add_online_video(slide, embed_url, poster_jpeg, x, y, w, h, title=""):
    """Add a PowerPoint 'Online Video' (plays from the web inside the slide) as a cover picture
    that carries the video links PowerPoint itself writes."""
    pic = slide.shapes.add_picture(io.BytesIO(poster_jpeg), x, y, w, h)
    rid_video = slide.part.relate_to(embed_url, RT.VIDEO, is_external=True)
    rid_media = slide.part.relate_to(embed_url, "http://schemas.microsoft.com/office/2007/relationships/media", is_external=True)
    el = pic._element
    c_nv = el.nvPicPr.cNvPr
    c_nv.set("descr", "Online video" + (f": {title}" if title else ""))
    c_nv.append(parse_xml(f'<a:hlinkClick {nsdecls("a", "r")} r:id="" action="ppaction://media"/>'))
    nv = el.nvPicPr.nvPr
    nv.append(parse_xml(f'<a:videoFile {nsdecls("a", "r")} r:link="{rid_video}"/>'))
    nv.append(parse_xml(
        f'<p:extLst {nsdecls("p", "r")}><p:ext uri="{{DAA4B4D4-6D71-4841-9C94-3DE7FCFB9230}}">'
        f'<p14:media xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" r:link="{rid_media}"/>'
        f'</p:ext></p:extLst>'))
    return pic


def save_presentation(prs, out_path):
    """Save next to the target first, then swap it in, so a failure never leaves a half-written
    file and a locked file gives a clear message instead of a silent no-op."""
    out_path = os.path.abspath(out_path)
    folder = os.path.dirname(out_path)
    try:
        fd, tmp_path = tempfile.mkstemp(suffix=".tmp", prefix=".slideshow_", dir=folder)
        os.close(fd)
    except OSError as e:
        raise OSError(f"Cannot write in the folder {folder}: {e.strerror or e}") from None
    try:
        prs.save(tmp_path)
        size = os.path.getsize(tmp_path)
        try:
            os.replace(tmp_path, out_path)
        except PermissionError:
            raise PermissionError(
                f"Windows will not let the app replace \"{os.path.basename(out_path)}\". "
                "It is probably open in PowerPoint or another program. Close it and try again, "
                "or save under a different name.") from None
        if not os.path.exists(out_path) or os.path.getsize(out_path) != size:
            raise OSError("The file was written but could not be checked on disk. Please try again.")
    finally:
        if os.path.exists(tmp_path):
            try:
                os.remove(tmp_path)
            except OSError:
                pass


def build(zip_path, out_path, opts=None, progress=None):
    """Single-section convenience wrapper: a zip (optional) plus opts.extras."""
    opts = opts or Options()
    zips = [("zip", zip_path, opts.include)] if zip_path else []
    extras = [tuple(e) for e in (opts.extras or [])]
    sec = Section("", (extras + zips) if opts.extras_first else (zips + extras))
    return build_sections([sec], out_path, opts, progress)


def build_sections(sections, out_path, opts=None, progress=None):
    """Build the presentation from one or more sections.
    progress(done, total, text) is optional. Returns (slides_made, [skipped])."""
    opts = opts or Options()
    say = progress or (lambda *a: None)
    prs = Presentation()
    prs.slide_width, prs.slide_height = (Inches(13.333), Inches(7.5)) if opts.widescreen else (Inches(10), Inches(7.5))
    W, H = prs.slide_width, prs.slide_height
    blank = prs.slide_layouts[6]
    bg = RGBColor.from_string(opts.background.lstrip("#").upper())
    lum = 0.299 * bg[0] + 0.587 * bg[1] + 0.114 * bg[2]
    fg = RGBColor(0x11, 0x11, 0x11) if lum > 150 else RGBColor(0xFF, 0xFF, 0xFF)
    cap_h = Inches(0.5) if opts.captions else 0
    box_h = H - cap_h

    def new_slide():
        s = prs.slides.add_slide(blank)
        s.background.fill.solid(); s.background.fill.fore_color.rgb = bg
        return s

    accent = RGBColor.from_string(opts.accent.lstrip("#").upper())
    muted = RGBColor(*[round(f * 0.55 + g * 0.45) for f, g in zip(fg, bg)])  # softer text colour

    def text(slide, s, x, y, w, h, size, bold=False, link=None, color=None, runs=None, align="center"):
        """One paragraph. runs=[(text, size, bold, color), ...] mixes styles on one line."""
        tb = slide.shapes.add_textbox(x, y, w, h); tf = tb.text_frame; tf.word_wrap = True
        tf.vertical_anchor = MSO_ANCHOR.MIDDLE
        p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER if align == "center" else PP_ALIGN.LEFT
        for t_, sz, bd, col in (runs or [(s, size, bold, color)]):
            r = p.add_run(); r.text = t_; r.font.size = Pt(sz); r.font.bold = bd
            r.font.name = "Calibri"; r.font.color.rgb = col or fg
        if link:  # whole box is clickable, so the text keeps our colour
            tb.click_action.hyperlink.address = link
        return tb

    def accent_bar(slide, cx, y, w=Inches(1.4), h=Inches(0.09)):
        bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, int(cx - w / 2), int(y), int(w), int(h))
        bar.fill.solid(); bar.fill.fore_color.rgb = accent; bar.line.fill.background()
        bar.shadow.inherit = False
        return bar

    def size_for(s_, big, mid, small):  # shrink long text so it stays on two lines at most
        return big if len(s_) <= 26 else mid if len(s_) <= 46 else small

    def title_slide(title_, subtitle_):
        sl = new_slide(); cx = W / 2
        accent_bar(sl, cx, H / 2 - Inches(1.55))
        text(sl, title_, Inches(0.9), H / 2 - Inches(1.35), W - Inches(1.8), Inches(1.7), size_for(title_, 60, 46, 36), True)
        if subtitle_:
            text(sl, subtitle_, Inches(0.9), H / 2 + Inches(0.45), W - Inches(1.8), Inches(0.6), 24, False, color=muted)

    def section_slide(num, name_):
        sl = new_slide(); cx = W / 2
        text(sl, f"{num:02d}", Inches(0.9), H / 2 - Inches(1.75), W - Inches(1.8), Inches(0.6), 28, True, color=accent)
        text(sl, name_, Inches(0.9), H / 2 - Inches(1.15), W - Inches(1.8), Inches(1.7), size_for(name_, 72, 54, 40), True)
        accent_bar(sl, cx, H / 2 + Inches(0.7))

    def place_picture(slide, data, bx, by, bw, bh, mode, link=None):
        jpg, w, h = prep_image(data, opts, bw / bh)
        pw, ph = fit_box(w, h, bw, bh, mode)
        pic = slide.shapes.add_picture(io.BytesIO(jpg), int(bx + (bw - pw) / 2), int(by + (bh - ph) / 2), int(pw), int(ph))
        if link:
            pic.click_action.hyperlink.address = link
        return pic

    zips = {}  # path -> open ZipFile
    try:
        # ---- plan: [(section name, [(kind, display name, note, (how, src, zf))])]
        plan = []
        for sec in sections:
            items = []
            for src in sec.sources:
                if src[0] == "zip":
                    zf = zips.get(src[1]) or zips.setdefault(src[1], zipfile.ZipFile(src[1]))
                    media = list_media(zf, opts.order)
                    if src[2] is not None:
                        media = [(k, i) for k, i in media if i.filename in src[2]]
                    items += [(k, os.path.basename(i.filename), i.filename, ("zip", i, zf)) for k, i in media]
                elif src[0] == "file":
                    ext = os.path.splitext(src[1])[1].lower()
                    kind = "image" if ext in IMAGE_EXT else "video" if ext in VIDEO_EXT else "bad"
                    items.append((kind, os.path.basename(src[1]), src[1], ("path", src[1], None)))
                else:
                    kind = url_media_kind(src[1])
                    nm = os.path.basename(urllib.parse.urlparse(src[1]).path) or src[1]
                    items.append((kind or "link", nm if kind else src[1], src[1], ("url", src[1], None)))
            if items:
                plan.append((sec.name, items))
        total = sum(len(i) for _, i in plan)
        if not total:
            raise ValueError("Nothing to add: no supported images, videos or links were chosen.")

        skipped, made, n = [], 0, 0
        with tempfile.TemporaryDirectory() as tmp:
            first_zip = next(iter(zips), None)
            default_title = os.path.splitext(os.path.basename(first_zip))[0] if first_zip else "Slideshow"
            title = opts.title.strip() or default_title
            prs.core_properties.title = title
            names = [n_ for n_, _ in plan if n_]
            if opts.title_slide:
                title_slide(title, "  ·  ".join(names) if len(names) > 1 else "")
            for sec_i, (sec_name, items) in enumerate(plan, 1):
                if opts.section_slides and sec_name:
                    section_slide(sec_i, sec_name)
                for kind, name, note, (how, src, zf) in items:
                    n += 1
                    say(n - 1, total, f"Adding {n} of {total}: {name}")
                    slide = None
                    try:
                        if kind == "bad":
                            raise ValueError("not an image or video type")
                        if kind == "link":
                            info = fetch_link_info(src)
                            slide = new_slide()
                            bar_h = Inches(0.9)
                            emb = youtube_embed_url(src) if opts.youtube_embed else None
                            if emb:  # plays inside the slide; the bar underneath is a fallback link
                                bar_h = Inches(0.8)
                                pw, ph = fit_box(16, 9, W, H - bar_h, "contain")
                                add_online_video(slide, emb, make_poster(info["thumb"]), int((W - pw) / 2), int((H - bar_h - ph) / 2),
                                                 int(pw), int(ph), info["title"])
                                text(slide, "", Inches(0.4), H - bar_h, W - Inches(0.8), bar_h, 0, link=src, runs=[
                                    (info["title"], 22, True, fg), ("   if it does not play, click here to open it", 16, False, muted)])
                            elif info["thumb"]:  # full-page thumbnail; clicking anywhere on it opens the link
                                place_picture(slide, info["thumb"], 0, 0, W, H - bar_h, "contain", src)
                                text(slide, "", Inches(0.4), H - bar_h, W - Inches(0.8), bar_h, 0, link=src, runs=[
                                    (info["title"], 22, True, fg), ("   click to open", 16, False, muted)])
                            else:
                                accent_bar(slide, W / 2, H / 2 - Inches(1.45))
                                text(slide, info["title"], Inches(0.9), H / 2 - Inches(1.25), W - Inches(1.8), Inches(1.4), size_for(info["title"], 54, 42, 34), True, src)
                                shown = src if len(src) <= 70 else src[:67] + "…"
                                text(slide, "Click to open", Inches(0.9), H / 2 + Inches(0.3), W - Inches(1.8), Inches(0.5), 24, True, src, color=accent)
                                text(slide, shown, Inches(0.9), H / 2 + Inches(0.85), W - Inches(1.8), Inches(0.5), 16, False, src, color=muted)
                            name = info["title"]
                        elif kind == "image":
                            if how == "zip":
                                if src.file_size > MAX_ZIP_MEMBER:
                                    raise ValueError("file too large")
                                data = zf.read(src)
                            elif how == "path":
                                with open(src, "rb") as f:
                                    data = f.read()
                            else:
                                p = download_file(src, os.path.join(tmp, f"i{n}"))
                                with open(p, "rb") as f:
                                    data = f.read()
                            slide = new_slide()
                            place_picture(slide, data, 0, 0, W, box_h, opts.fit)
                        else:  # video
                            ext = os.path.splitext(name)[1].lower() or ".mp4"
                            if how == "path":
                                vpath = src
                            else:
                                vpath = os.path.join(tmp, f"v{n}{ext}")  # our own name: no path tricks
                                if how == "zip":
                                    if src.file_size > MAX_ZIP_MEMBER:
                                        raise ValueError("file too large")
                                    with zf.open(src) as r, open(vpath, "wb") as f:
                                        while True:
                                            chunk = r.read(1 << 20)
                                            if not chunk:
                                                break
                                            f.write(chunk)
                                else:
                                    download_file(src, vpath)
                            w, h, poster = video_info(vpath)
                            slide = new_slide()
                            pw, ph = fit_box(w, h, W, box_h, "contain")
                            slide.shapes.add_movie(vpath, int((W - pw) / 2), int((box_h - ph) / 2), int(pw), int(ph),
                                                   poster_frame_image=io.BytesIO(poster), mime_type=MIME.get(ext, "video/mp4"))
                        if opts.captions and kind != "link":
                            text(slide, name, Inches(0.4), H - cap_h, W - Inches(0.8), cap_h, 14, color=muted)
                        if opts.notes:
                            slide.notes_slide.notes_text_frame.text = note
                        made += 1
                    except Exception as e:  # skip unreadable items but keep going
                        skipped.append(f"{name} ({e})")
                        if slide is not None:
                            _drop_last(prs)
            say(total, total, "Saving…")
            save_presentation(prs, out_path)  # must happen before temp videos are deleted
    finally:
        for z in zips.values():
            z.close()
    return made, skipped


def _drop_last(prs):
    ids = prs.slides._sldIdLst
    prs.part.drop_rel(ids[-1].rId)
    ids.remove(ids[-1])


# ---------------------------------------------------------------- GUI
def load_theme_pref():
    try:
        with open(os.path.join(config_dir(), "theme.txt")) as f:
            return f.read().strip() != "light"
    except OSError:
        return True  # dark by default


def save_theme_pref(is_dark):
    try:
        os.makedirs(config_dir(), exist_ok=True)
        with open(os.path.join(config_dir(), "theme.txt"), "w") as f:
            f.write("dark" if is_dark else "light")
    except OSError:
        pass


def human(n):
    return f"{n / 1048576:.1f} MB" if n >= 1048576 else f"{max(1, n // 1024)} KB"


def run_gui(initial_zip=None):
    import queue
    import threading
    import tkinter as tk
    from tkinter import colorchooser, filedialog, messagebox, ttk

    root = tk.Tk()
    root.title("Slideshow Maker")
    try:  # window / taskbar icon; the file sits beside the script or inside the exe
        here = getattr(sys, "_MEIPASS", os.path.dirname(os.path.abspath(__file__)))
        root.iconphoto(True, tk.PhotoImage(file=os.path.join(here, "icon.png")))
    except Exception:
        pass
    tmp = tempfile.TemporaryDirectory(prefix="slideshow_")
    root.protocol("WM_DELETE_WINDOW", lambda: (tmp.cleanup(), root.destroy()))
    pad = {"padx": 8, "pady": 3}

    jobs = queue.Queue()

    def ui(fn):  # worker threads hand work to the main thread through this queue
        jobs.put(fn)

    def pump():
        try:
            while True:
                jobs.get_nowait()()
        except queue.Empty:
            pass
        root.after(100, pump)
    root.after(100, pump)

    scrollers = []  # tick-list canvases that scroll with the mouse wheel when the pointer is over them

    # Layout for small screens: the progress bar and Create button stay pinned at the bottom;
    # everything above sits in a scrollable area that only shows a scrollbar if it does not fit.
    bottom = ttk.Frame(root, padding=(18, 4, 18, 12)); bottom.pack(side="bottom", fill="x")
    vsb = ttk.Scrollbar(root, orient="vertical")
    body = tk.Canvas(root, highlightthickness=0); body.pack(side="left", fill="both", expand=True)
    vsb.config(command=body.yview); body.config(yscrollcommand=vsb.set)
    frm = ttk.Frame(body, padding=(18, 8)); frm.columnconfigure(0, weight=1)
    body_win = body.create_window((0, 0), window=frm, anchor="nw")

    def fit_scroll(_e=None):
        body.configure(scrollregion=(0, 0, frm.winfo_reqwidth(), frm.winfo_reqheight()))
        body.itemconfigure(body_win, width=body.winfo_width())
        if frm.winfo_reqheight() > body.winfo_height() + 1:
            if not vsb.winfo_ismapped():
                vsb.pack(side="right", fill="y", before=body)
        elif vsb.winfo_ismapped():
            vsb.pack_forget(); body.yview_moveto(0)
    frm.bind("<Configure>", fit_scroll); body.bind("<Configure>", fit_scroll)

    def wheel(ev):
        w = root.winfo_containing(ev.x_root, ev.y_root)
        step = -1 * (ev.delta // 120)
        while w is not None:
            if w in scrollers:
                w.yview_scroll(step, "units"); return
            w = w.master
        if vsb.winfo_ismapped():
            body.yview_scroll(step, "units")
    root.bind_all("<MouseWheel>", wheel)

    muted_labels = []

    def muted(parent, **kw):  # secondary text in a softer colour (recoloured when the theme changes)
        lb = tk.Label(parent, anchor="w", **kw); muted_labels.append(lb); return lb

    # ---- header: icon, name, light/dark switch
    head = ttk.Frame(frm); head.grid(row=0, column=0, sticky="we", pady=(0, 6)); head.columnconfigure(1, weight=1)
    try:
        import base64
        buf = io.BytesIO()
        Image.open(os.path.join(here, "icon.png")).convert("RGBA").resize((38, 38), Image.LANCZOS).save(buf, "PNG")
        logo = tk.PhotoImage(data=base64.b64encode(buf.getvalue()))
        ttk.Label(head, image=logo).grid(row=0, column=0, rowspan=2, padx=(0, 10))
        head.logo = logo  # keep a reference
    except Exception:
        pass
    ttk.Label(head, text="Slideshow Maker", style="Title.TLabel").grid(row=0, column=1, sticky="w")
    muted(head, text="Announcements and worship, built into one PowerPoint").grid(row=1, column=1, sticky="w")
    dark = tk.BooleanVar(value=load_theme_pref())
    ttk.Checkbutton(head, text="Dark", variable=dark, style="Switch.TCheckbutton",
                    command=lambda: (save_theme_pref(dark.get()), apply_theme(dark.get()))).grid(row=0, column=2, rowspan=2, sticky="e")

    nb = ttk.Notebook(frm); nb.grid(row=1, column=0, sticky="we", pady=4)

    # ---- a tick-list used by both tabs
    class Checklist:
        def __init__(self, parent, row, clear_text=None, height=150):
            self.rows = []
            box = ttk.Frame(parent); box.grid(row=row, column=0, columnspan=4, sticky="we", pady=(6, 0))
            box.columnconfigure(0, weight=1)
            self.cv = tk.Canvas(box, height=height, highlightthickness=0)
            sb = ttk.Scrollbar(box, orient="vertical", command=self.cv.yview)
            self.inner = ttk.Frame(self.cv)
            self.inner.bind("<Configure>", lambda e: self.cv.configure(scrollregion=self.cv.bbox("all")))
            self.cv.create_window((0, 0), window=self.inner, anchor="nw"); self.cv.configure(yscrollcommand=sb.set)
            self.cv.grid(row=0, column=0, sticky="we"); sb.grid(row=0, column=1, sticky="ns")
            scrollers.append(self.cv)
            tools = ttk.Frame(box); tools.grid(row=1, column=0, columnspan=2, sticky="w", pady=(6, 0))
            ttk.Button(tools, text="Tick all", command=lambda: self.set_all(True)).pack(side="left")
            ttk.Button(tools, text="Untick all", command=lambda: self.set_all(False)).pack(side="left", padx=6)
            ttk.Button(tools, text="Use HQ versions", command=lambda: self.prefer("HQ")).pack(side="left")
            ttk.Button(tools, text="Use LQ versions", command=lambda: self.prefer("LQ")).pack(side="left", padx=6)
            if clear_text:
                ttk.Button(tools, text=clear_text, command=self.clear).pack(side="left")
            self.count = ttk.Label(box, text="Nothing here yet."); self.count.grid(row=2, column=0, sticky="w")

        def add(self, src, name, label, value):
            self.rows.append({"src": src, "name": name, "label": label, "value": value, "var": tk.BooleanVar(value=True)})

        def render(self):
            for w in self.inner.winfo_children():
                w.destroy()
            for r in self.rows:
                ttk.Checkbutton(self.inner, text=r["label"], variable=r["var"], command=update_state).pack(anchor="w")
            update_state()

        def ticked(self):
            return [r for r in self.rows if r["var"].get()]

        def set_all(self, on):
            for r in self.rows:
                r["var"].set(on)
            update_state()

        def prefer(self, q):
            drop = quality_unticks([r["name"] for r in self.rows], q)
            if not drop:
                messagebox.showinfo("Slideshow Maker", "No file names contain HQ or LQ, so tick the ones you want by hand.")
                return
            for r in self.rows:
                r["var"].set(r["name"] not in drop)
            update_state()

        def clear(self):
            self.rows = []; self.render()

        def sources(self):
            """Ticked rows as build_sections() sources, keeping the list order."""
            out, inc = [], {}
            for r in self.ticked():
                if r["src"] == "zip":
                    path, member = r["value"]
                    if path not in inc:
                        inc[path] = set(); out.append(("zip", path, inc[path]))
                    inc[path].add(member)
                else:
                    out.append((r["src"], r["value"]))
            return out

    def update_state():
        for cl, nm in ((A, "Announcements"), (W, "Worship")):
            n = len(cl.ticked())
            cl.count.config(text=f"{n} of {len(cl.rows)} ticked." if cl.rows else "Nothing here yet.")
        go.config(state="normal" if (A.ticked() or W.ticked()) else "disabled")

    def fetch_zip(url, label, dest, on_done, buttons, fetcher=None):
        """Download in the background, then call on_done(result) on the main thread.
        Default result is the zip's path; a custom fetcher(url, dest, progress) can return anything."""
        for bt in buttons:
            bt.config(state="disabled")
        status.config(text=f"Downloading {label}…")

        def prog(done, total):
            ui(lambda: (bar.config(value=100 * done / total if total else 0),
                        status.config(text=f"Downloading {label}: {human(done)}" + (f" of {human(total)}" if total else ""))))

        def work():
            try:
                result = fetcher(url, dest, prog) if fetcher else download_zip(url, dest, prog)
                ui(lambda: on_done(result))
            except Exception as e:
                err = str(e)  # 'e' is deleted when this block ends, before the queued call runs
                ui(lambda: (status.config(text="Download failed."), messagebox.showerror("Slideshow Maker", f"Could not download {label}:\n{err}")))
            finally:
                ui(lambda: ([bt.config(state="normal") for bt in buttons], bar.config(value=0)))
        threading.Thread(target=work, daemon=True).start()

    def list_zip_into(cl, path, tag=""):
        try:
            media = describe_media(path, "name")
        except Exception as e:
            messagebox.showerror("Slideshow Maker", f"Could not read that zip: {e}"); return False
        if not media:
            messagebox.showwarning("Slideshow Maker", "No supported images or videos in that zip."); return False
        for name, kind, size in media:
            cl.add("zip", os.path.basename(name), f"[{kind}]  {os.path.basename(name)}   ({human(size)}){tag}", (path, name))
        return True

    # ================= tab 1: Announcements
    t1 = ttk.Frame(nb, padding=10); nb.add(t1, text="  Announcements  ")
    t1.columnconfigure(1, weight=1)
    ttk.Label(t1, text="Location").grid(row=0, column=0, sticky="w")
    loc = tk.StringVar()
    loc_box = ttk.Combobox(t1, textvariable=loc, state="readonly"); loc_box.grid(row=0, column=1, sticky="we", padx=8)
    dl_btn = ttk.Button(t1, text="Download folder", style="Accent.TButton"); dl_btn.grid(row=0, column=2)
    ed_btn = ttk.Button(t1, text="Edit locations…"); ed_btn.grid(row=0, column=3, padx=(8, 0))
    ttk.Label(t1, text="or a zip").grid(row=1, column=0, sticky="w")
    zp = tk.StringVar()
    ttk.Entry(t1, textvariable=zp).grid(row=1, column=1, sticky="we", padx=8, pady=4)
    zb = ttk.Button(t1, text="Choose…"); zb.grid(row=1, column=2)
    A = Checklist(t1, 2, height=170)

    def refresh_locs():
        locs = parse_locations(load_locations_text())
        loc_box["values"] = [n for n, _ in locs]
        if locs and loc.get() not in loc_box["values"]:
            loc.set(locs[0][0])
        dl_btn.config(state="normal" if locs else "disabled")
        return dict(locs)
    refresh_locs()

    def load_announcements(path, label):
        A.rows = []
        if list_zip_into(A, path):
            zp.set(label)
            status.config(text="Announcement files loaded. Tick the ones you want.")
        A.render()

    def choose_zip():
        p = filedialog.askopenfilename(filetypes=[("Zip files", "*.zip")])
        if p:
            load_announcements(p, p)
    zb.config(command=choose_zip)

    def download_loc():
        name = loc.get(); url = refresh_locs().get(name)
        if url:
            fetch_zip(url, name, os.path.join(tmp.name, "announcements.zip"),
                      lambda p: load_announcements(p, f"{name} (downloaded)"), [dl_btn, zb])
    dl_btn.config(command=download_loc)

    def edit_locations():
        win = tk.Toplevel(root); win.title("Locations"); win.transient(root)
        ttk.Label(win, wraplength=520, justify="left", text=(
            "One location per line, written as:   Name | Dropbox folder link\n"
            "Example:   Cape Town | https://www.dropbox.com/scl/fo/abc123/xyz?rlkey=...&dl=0")
        ).pack(padx=10, pady=8, anchor="w")
        box = tk.Text(win, width=80, height=16); box.pack(padx=10, fill="both", expand=True)
        box.insert("1.0", load_locations_text())

        def save():
            save_locations_text(box.get("1.0", "end").strip() + "\n")
            refresh_locs(); win.destroy()
        ttk.Button(win, text="Save", command=save).pack(pady=8)
    ed_btn.config(command=edit_locations)

    # ================= tab 2: Worship
    t2 = ttk.Frame(nb, padding=10); nb.add(t2, text="  Worship  ")
    t2.columnconfigure(1, weight=1)
    yt = tk.StringVar(); dbx = tk.StringVar()
    ttk.Label(t2, text="YouTube or web link").grid(row=0, column=0, sticky="w")
    ye = ttk.Entry(t2, textvariable=yt); ye.grid(row=0, column=1, sticky="we", padx=8, pady=3)
    yb = ttk.Button(t2, text="Add link", style="Accent.TButton"); yb.grid(row=0, column=2)
    ttk.Label(t2, text="Dropbox link").grid(row=1, column=0, sticky="w")
    de = ttk.Entry(t2, textvariable=dbx); de.grid(row=1, column=1, sticky="we", padx=8, pady=3)
    db = ttk.Button(t2, text="Download & add", style="Accent.TButton"); db.grid(row=1, column=2)
    ttk.Label(t2, text="Videos or images").grid(row=2, column=0, sticky="w")
    fb = ttk.Button(t2, text="Add files from this computer…"); fb.grid(row=2, column=1, sticky="w", padx=8, pady=3)
    muted(t2, wraplength=560, justify="left", text=(
        "A Dropbox link can be a folder or a single video or image. YouTube links play inside the slide "
        "(internet needed). If PowerPoint says \"Cannot Play Media\", choose \"Open in the browser\" under Options.")
    ).grid(row=3, column=0, columnspan=4, sticky="w")
    W = Checklist(t2, 4, "Remove all", height=120)
    counter = {"n": 0}

    def add_link():
        u = yt.get().strip()
        if not re.match(r"^https?://\S+$", u):
            messagebox.showwarning("Slideshow Maker", "Paste a full link that starts with http:// or https://"); return
        kind = url_media_kind(u)
        tag = {"image": "[image link]", "video": "[video link]"}.get(kind) or ("[YouTube playlist]" if youtube_playlist(u) else "[web link]")
        W.add("url", os.path.basename(u) or u, f"{tag}  {u}", u)
        yt.set(""); W.render()
    yb.config(command=add_link); ye.bind("<Return>", lambda e: add_link())

    def add_dropbox():
        u = dbx.get().strip()
        try:
            dropbox_zip_url(u)
        except ValueError as e:
            messagebox.showwarning("Slideshow Maker", str(e)); return
        counter["n"] += 1
        label = f"Dropbox link {counter['n']}"

        def done(res):
            kind, path = res
            if kind == "zip":
                ok = list_zip_into(W, path, "  — Dropbox")
            else:  # a single video or image
                k = "video" if os.path.splitext(path)[1].lower() in VIDEO_EXT else "image"
                nm = os.path.basename(path)
                W.add("file", nm, f"[{k}]  {nm}   ({human(os.path.getsize(path))})  — Dropbox", path)
                ok = True
            if ok:
                dbx.set("")
            W.render()
        fetch_zip(u, label, os.path.join(tmp.name, f"worship{counter['n']}"), done, [db],
                  fetcher=lambda url, dest, prog: download_dropbox(url, dest, prog))
    db.config(command=add_dropbox); de.bind("<Return>", lambda e: add_dropbox())

    def add_files():
        paths = filedialog.askopenfilenames(title="Choose videos or images", filetypes=[
            ("Videos and images", " ".join("*" + e for e in sorted(IMAGE_EXT | VIDEO_EXT))), ("All files", "*.*")])
        for p in paths:
            k = "video" if os.path.splitext(p)[1].lower() in VIDEO_EXT else "image"
            W.add("file", os.path.basename(p), f"[{k}]  {os.path.basename(p)}   ({human(os.path.getsize(p))})  — from this computer", p)
        W.render()
    fb.config(command=add_files)

    # ================= options
    op = ttk.Frame(nb, padding=10); nb.add(op, text="  Options  ")
    op.columnconfigure(1, weight=1); op.columnconfigure(3, weight=1)
    title = tk.StringVar(); bgc = tk.StringVar(value="#000000")
    order = tk.StringVar(value="File name"); fit = tk.StringVar(value="Fit whole picture"); size = tk.StringVar(value="2560")
    ytmode = tk.StringVar(value="Play inside the slide")
    b = {k: tk.BooleanVar(value=d) for k, d in (("title_slide", True), ("sections", True), ("captions", False), ("notes", False), ("wide", True))}
    ttk.Label(op, text="Presentation title (optional)").grid(row=0, column=0, sticky="w")
    ttk.Entry(op, textvariable=title, width=30).grid(row=0, column=1, columnspan=3, sticky="we", padx=8, pady=2)
    for i, (lab, var, vals) in enumerate((("Order of files in a folder", order, ["File name", "Date in zip", "Order in zip"]),
                                          ("Image fit", fit, ["Fit whole picture", "Fill slide (crops edges)"]),
                                          ("Max image size (px)", size, ["1920", "2560", "Original"]),
                                          ("YouTube links", ytmode, ["Play inside the slide", "Open in the browser"]))):
        ttk.Label(op, text=lab).grid(row=1 + i // 2, column=(i % 2) * 2, sticky="w", pady=2)
        ttk.Combobox(op, textvariable=var, values=vals, state="readonly", width=20).grid(row=1 + i // 2, column=(i % 2) * 2 + 1, padx=8, sticky="w")
    bgb = ttk.Button(op, text="Background colour…"); bgb.grid(row=3, column=0, sticky="w", pady=2)
    bgl = tk.Label(op, textvariable=bgc, width=10, bg="#000000", fg="#ffffff"); bgl.grid(row=3, column=1, sticky="w", padx=8)

    def pick_bg():
        c = colorchooser.askcolor(color=bgc.get())[1]
        if c:
            bgc.set(c); bgl.config(bg=c, fg="#111111" if sum(int(c[i:i + 2], 16) for i in (1, 3, 5)) > 450 else "#ffffff")
    bgb.config(command=pick_bg)
    for i, (lab, k) in enumerate((("Add a title slide", "title_slide"), ("Add a heading slide for each section", "sections"),
                                  ("Widescreen 16:9", "wide"), ("Caption slides with file names", "captions"),
                                  ("File name in speaker notes", "notes"))):
        ttk.Checkbutton(op, text=lab, variable=b[k]).grid(row=4 + i // 2, column=(i % 2) * 2, columnspan=2, sticky="w")

    # ================= create
    bottom.columnconfigure(0, weight=1)
    bar = ttk.Progressbar(bottom, maximum=100); bar.grid(row=0, column=0, columnspan=2, sticky="we", pady=(0, 6))
    status = muted(bottom, text="", wraplength=440, justify="left"); status.grid(row=1, column=0, sticky="w")
    go = ttk.Button(bottom, text="Create PowerPoint", state="disabled", style="Big.Accent.TButton"); go.grid(row=1, column=1, sticky="e", padx=(12, 0))

    def on_progress(d, t, txt):
        ui(lambda: (bar.config(value=100 * d / max(t, 1)), status.config(text=txt)))

    def work(sections, out, o):
        try:
            made, skipped = build_sections(sections, out, o, on_progress)
            when = time.strftime("%H:%M:%S", time.localtime(os.path.getmtime(out)))
            detail = f"{out}\n{human(os.path.getsize(out))}, {made} slides, saved at {when}"
            note = f"\n\nSkipped {len(skipped)}:\n" + "\n".join(skipped[:8]) if skipped else ""
            ui(lambda: (status.config(text=f"Done: {made} slides."), messagebox.showinfo("Slideshow Maker", f"Saved:\n{detail}{note}")))
        except Exception as e:
            err = str(e)
            ui(lambda: (status.config(text="Failed."), messagebox.showerror("Slideshow Maker", err)))
        finally:
            ui(lambda: go.config(state="normal"))

    def start():
        sections = [Section("Announcements", A.sources()), Section("Worship", W.sources())]
        if not any(s_.sources for s_ in sections):
            messagebox.showwarning("Slideshow Maker", "Tick at least one item."); return
        stem = loc.get() if "(downloaded)" in zp.get() else (os.path.splitext(os.path.basename(zp.get()))[0] if zp.get() else "Slideshow")
        out = filedialog.asksaveasfilename(defaultextension=".pptx", initialfile=f"{stem}.pptx", filetypes=[("PowerPoint", "*.pptx")])
        if not out:
            return
        o = Options(title=title.get() or stem, title_slide=b["title_slide"].get(), section_slides=b["sections"].get(),
                    order={"File name": "name", "Date in zip": "date", "Order in zip": "zip"}[order.get()],
                    fit="cover" if fit.get().startswith("Fill") else "contain", widescreen=b["wide"].get(),
                    background=bgc.get().lstrip("#"), max_px=0 if size.get() == "Original" else int(size.get()),
                    captions=b["captions"].get(), notes=b["notes"].get(),
                    youtube_embed=ytmode.get().startswith("Play"))
        go.config(state="disabled")
        threading.Thread(target=work, args=(sections, out, o), daemon=True).start()
    go.config(command=start)

    def apply_theme(is_dark):
        if sv_ttk:
            sv_ttk.set_theme("dark" if is_dark else "light")
        st_ = ttk.Style()
        fam = "Segoe UI" if sys.platform == "win32" else "TkDefaultFont"
        muted = "#9aa0a6" if is_dark else "#5f6368"
        st_.configure("Muted.TLabel", foreground=muted)
        st_.map("Muted.TLabel", foreground=[("!disabled", muted)])
        st_.configure("Title.TLabel", font=(fam, 16, "bold"))
        st_.configure("Big.Accent.TButton", padding=(26, 8), font=(fam, 11, "bold"))
        bgc_ = st_.lookup("TFrame", "background") or ("#1c1c1c" if is_dark else "#fafafa")
        body.configure(bg=bgc_)
        for cl in (A, W):
            cl.cv.configure(bg=bgc_)
        font_ = st_.lookup("TLabel", "font") or "TkDefaultFont"
        for lb in muted_labels:
            lb.configure(fg=muted, bg=bgc_, font=font_)
    apply_theme(dark.get())

    # size the window to its content, but never larger than the screen (leaving room for the
    # title bar and taskbar); anything that does not fit scrolls
    root.update_idletasks()
    sw, sh = root.winfo_screenwidth(), root.winfo_screenheight()
    want_w, want_h = frm.winfo_reqwidth() + 20, frm.winfo_reqheight() + bottom.winfo_reqheight() + 4
    w, h = min(want_w, sw - 40), min(want_h, sh - 110)
    root.geometry(f"{w}x{h}+{max(0, (sw - w) // 2)}+{max(0, (sh - h) // 3)}")
    root.minsize(min(520, w), min(360, h))
    fit_scroll()

    if initial_zip:
        load_announcements(initial_zip, initial_zip)
    root.mainloop()


def _cli(args):
    """slideshow_maker.py in.zip out.pptx
       slideshow_maker.py --url <Dropbox folder link> out.pptx [--prefer HQ|LQ]
       add  --add <file or link>  (repeatable) to either form"""
    prefer, extras = None, []
    while "--add" in args:  # repeatable: a local file or a link
        i = args.index("--add"); v = args[i + 1]; del args[i:i + 2]
        extras.append(("url" if re.match(r"^https?://", v) else "file", v))
    if "--prefer" in args:
        i = args.index("--prefer"); prefer = args[i + 1]; del args[i:i + 2]
    with tempfile.TemporaryDirectory() as tmp:
        if args[0] == "--url":
            src = download_zip(args[1], os.path.join(tmp, "folder.zip"), lambda d, t: print(f"\rdownloaded {human(d)}", end=""))
            print(); out = args[2]
        else:
            src, out = args[0], args[1]
        o = Options(extras=extras or None)
        if prefer:
            names = [n for n, _, _ in describe_media(src)]
            o.include = set(names) - quality_unticks(names, prefer)
        n, sk = build(src, out, o, lambda d, t, s: print(s))
    print(f"{n} slides" + (f", skipped: {sk}" if sk else ""))


if __name__ == "__main__":
    a = sys.argv[1:]
    if a and (a[0] == "--url" or (a[0].lower().endswith(".zip") and len(a) >= 2)):
        _cli(a)
    else:
        run_gui(a[0] if a and a[0].lower().endswith(".zip") else None)
