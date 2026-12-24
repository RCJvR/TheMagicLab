/* ============================================================
   THE MAGIC LAB — Study Spellbook pictures (assets/notebook-pictures.js)
   A picture in a note is saved in the page as src "nbmedia:<owner>/<id>.jpg".
   The picture itself is kept on the device and in the private notebook-media
   bucket (supabase-notebook-media.sql); notebook.js does the saving.
   Every picture is redrawn as a smaller JPEG first, which also removes the
   location and camera details a phone photo carries.
   ============================================================ */
const SCHEME = 'nbmedia:';
const PATH = /^[0-9a-f-]{36}\/[0-9a-f-]{36}\.jpg$/;
const MAX_SIDE = 1600;
const MAX_BYTES = 1500000;      // the bucket takes 1.5 MB (1 572 864 bytes) per picture
const SIZES = [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']];

export const pictureSrc = path => SCHEME + path;
export const picturePath = src => {
  const p = String(src || '').startsWith(SCHEME) ? src.slice(SCHEME.length) : '';
  return PATH.test(p) ? p : '';
};

async function decode(file) {
  if (window.createImageBitmap) {
    try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { /* try an <img> */ }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new window.Image();
    img.src = url;
    await img.decode();
    return img;
  } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
}
// → { blob, width, height }; throws when the browser can't open the file.
export async function shrinkPicture(file) {
  const src = await decode(file);
  const w0 = src.naturalWidth || src.width, h0 = src.naturalHeight || src.height;
  if (!w0 || !h0) throw new Error('empty picture');
  for (const [side, quality] of [[MAX_SIDE, 0.82], [MAX_SIDE, 0.65], [1200, 0.65], [900, 0.6]]) {
    const k = Math.min(1, side / Math.max(w0, h0));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w0 * k)); c.height = Math.max(1, Math.round(h0 * k));
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);      // JPEG has no see-through parts
    g.drawImage(src, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', quality));
    if (blob && blob.size <= MAX_BYTES) { src.close && src.close(); return { blob, width: c.width, height: c.height }; }
  }
  throw new Error('picture too big');
}

const missingText = () => navigator.onLine ? 'This picture couldn’t be opened.' : 'This picture will show when you’re online.';

// Load the pictures inside finished HTML (printing, the teacher's page).
export function fillPictures(root, mediaUrl) {
  return Promise.all([...root.querySelectorAll('img[data-media]')].map(async img => {
    try {
      img.src = await mediaUrl(img.dataset.media);
      await img.decode();
    } catch (e) {
      const p = document.createElement('p');
      p.className = 'nb-pic-missing'; p.textContent = missingText();
      img.replaceWith(p);
    }
  }));
}

// The editor's picture: the stock image node plus our own source and three sizes.
export function pictureNode(Image, { el, ic, icons, mediaUrl }) {
  return Image.extend({
    draggable: true,
    addAttributes() {
      return Object.assign({}, this.parent && this.parent(), {
        src: { default: null, parseHTML: e => picturePath(SCHEME + (e.getAttribute('data-media') || '')) ? SCHEME + e.getAttribute('data-media') : e.getAttribute('src') },
        size: { default: 'l', parseHTML: e => (/nb-pic-([sml])/.exec(e.className) || [])[1] || 'l', renderHTML: () => ({}) }
      });
    },
    parseHTML() { return [{ tag: 'img[data-media]' }, { tag: 'img[src]:not([src^="data:"]):not([src^="blob:"])' }]; },
    renderHTML({ node, HTMLAttributes }) {
      const path = picturePath(node.attrs.src), a = Object.assign({}, HTMLAttributes, { class: 'nb-pic nb-pic-' + node.attrs.size });
      if (path) { delete a.src; a['data-media'] = path; }
      return ['img', a];
    },
    addNodeView() {
      return ({ node, getPos, editor }) => {
        let cur = node, shown = null;
        const dom = el('figure', { class: 'nb-picture', contenteditable: 'false' });
        const img = el('img', { alt: node.attrs.alt || 'Picture in my notes', draggable: 'false' });
        const note = el('p', { class: 'nb-pic-missing', hidden: true });
        dom.append(img, note);
        const btns = {};
        if (editor.isEditable) {
          const bar = el('div', { class: 'nb-drawing-bar' }), sizes = el('div', { class: 'nb-pic-sizes', role: 'group', 'aria-label': 'Picture size' });
          SIZES.forEach(([k, label]) => {
            btns[k] = el('button', { type: 'button', class: 'nb-btn nb-btn-sm', text: label });
            btns[k].addEventListener('click', () => { const at = getPos(); if (at != null) editor.view.dispatch(editor.state.tr.setNodeMarkup(at, null, Object.assign({}, cur.attrs, { size: k }))); });
            sizes.append(btns[k]);
          });
          const rm = el('button', { type: 'button', class: 'nb-icon-btn', title: 'Remove picture', 'aria-label': 'Remove picture' }, ic('trash-2'));
          rm.addEventListener('click', () => { const at = getPos(); editor.chain().focus().deleteRange({ from: at, to: at + cur.nodeSize }).run(); });
          bar.append(sizes, rm); dom.append(bar); icons(bar);
        }
        const show = async () => {
          dom.className = 'nb-picture nb-pic-' + (cur.attrs.size || 'l');
          Object.keys(btns).forEach(k => btns[k].setAttribute('aria-pressed', String(k === cur.attrs.size)));
          const src = cur.attrs.src;
          if (src === shown) return;
          shown = src;
          if (cur.attrs.width) { img.width = cur.attrs.width; img.height = cur.attrs.height || ''; }
          try {
            const path = picturePath(src), url = path ? await mediaUrl(path) : src;
            if (shown !== src) return;
            img.src = url; img.hidden = false; note.hidden = true;
          } catch (e) { shown = null; img.hidden = true; note.hidden = false; note.textContent = missingText(); }
        };
        const again = () => { if (!shown) show(); };
        window.addEventListener('online', again);
        show();
        return {
          dom,
          update(n) { if (n.type !== cur.type) return false; cur = n; show(); return true; },
          stopEvent: e => !!(e.target.closest && e.target.closest('.nb-drawing-bar')),
          ignoreMutation: () => true,
          destroy() { window.removeEventListener('online', again); }
        };
      };
    }
  }).configure({ allowBase64: false });
}

// Image files on a clipboard or in a drop.
export const pictureFiles = dt => [...((dt && dt.files) || [])].filter(f => /^image\//.test(f.type) && f.type !== 'image/svg+xml');
