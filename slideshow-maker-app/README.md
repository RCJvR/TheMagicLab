# Slideshow Maker

A Windows program that builds a PowerPoint (.pptx) from images, videos and links, laid out as
two sections: **Announcements** then **Worship**. It runs on your computer and has nothing to do
with the website.

## Get the .exe
1. On GitHub open **Actions → Build Slideshow Maker exe**, open the latest run.
2. Download **SlideshowMaker-windows** from the bottom of the page and unzip it.
3. Double-click `SlideshowMaker.exe`.

Windows may warn about an unknown publisher because the exe is not code-signed.
Choose "More info → Run anyway".

## Announcements tab
1. Click **Edit locations…** once and add one line per location: `Name | Dropbox folder link`
   (for example `Cape Town | https://www.dropbox.com/scl/fo/...`). Take each link from the
   uGroup Welcome page by clicking the location and copying the Dropbox address.
2. Pick a location and click **Download folder** (Dropbox sends the whole folder as one zip).
   Or choose a zip already on your computer.
3. Every image and video appears in a tick-list with its size. Untick what you do not want.
   **Use HQ versions / Use LQ versions** untick the other quality when file names contain
   `HQ` or `LQ` as a separate word; otherwise tick by hand (the larger file is the HQ one).

## Worship tab
Add anything, in any mix. Items appear in the tick-list in the order you add them.
- **YouTube link or playlist**: becomes a full-page slide with the video **playing inside
  PowerPoint** (PowerPoint's "Online Video"), so you do not have to leave the slideshow. Nothing
  is downloaded from YouTube; the video streams from YouTube when you present, so that computer
  needs internet and a recent PowerPoint for Windows or Mac (Keynote and Google Slides will not
  play it). A playlist link plays the whole playlist in order. Under the video is a line saying
  "if it does not play, click here to open it", which opens it in the browser instead. If you
  prefer that for everything, set **YouTube links → Open in the browser** in the options.
- **Other web page links** become a clickable slide that opens the page.
- A link **straight to a .mp4 / .jpg (etc.) file** is downloaded and embedded like any file.
- **Dropbox link**: can be a **folder** (downloaded, and its files listed to tick, like
  Announcements) or a link to a **single video or image** (downloaded and added as one item
  under its own file name). The app works out which one it is by itself. Links must be public
  shared links.
- **Files from this computer**: offline videos or images. Large videos are used where they are,
  not copied into memory.

## How the added slides look
The title slide, the numbered section slides ("01 Announcements", "02 Worship") and the link
slides share one design: bold white (or dark, on a light background) text, softer grey secondary
text and a short orange accent bar. The title slide lists the sections under the title. Pictures
and videos are never decorated. Colours follow the background colour you pick in the options.

## Troubleshooting
- **"Cannot Play Media" on a YouTube slide.** The slide is set up the way PowerPoint's own
  Insert → Video → Online Video does it, but playing it depends on PowerPoint's built-in web
  player and on YouTube allowing it. Test: in the same PowerPoint, use Insert → Video →
  Online Video and paste the same link. If that fails too, it is PowerPoint, the PowerPoint
  version, the internet connection or YouTube blocking embedding for that video (common for
  some music videos). Use **YouTube links → Open in the browser** in the options, or click the
  line under the video, which opens it in the browser.
- **"Saved" but the old file is still there.** The app saves to a temporary file and then swaps
  it in, and tells you the file size and time it saved. If Windows will not let it replace the
  file (usually because it is open in PowerPoint) the app now says so. Close the presentation
  first, or save under a new name.

## Small screens
The window is about 850 x 590 pixels, with the settings on a third **Options** tab, and it sizes
itself to the screen. The progress bar and **Create PowerPoint** stay at the bottom, and if the
screen is very small (or Windows scaling is high) a scrollbar appears for the rest. It was
checked down to an 800 x 480 screen.

## Look
A modern Windows 11-style theme, dark by default. The **Dark** switch at the top right changes
it to light, and the choice is remembered.

## Options (whole presentation)
Title, a title slide, a **heading slide for each section** ("Announcements", "Worship"; turn off
if you do not want them), file order, image fit, slide size, background colour, captions,
file names in speaker notes. Then **Create PowerPoint**.

## Command line (no window)
```
SlideshowMaker.exe in.zip out.pptx [--add file-or-link ...]
SlideshowMaker.exe --url "<Dropbox link>" out.pptx --prefer LQ [--add ...]
```

## Notes
- Images: jpg, png, gif, webp, bmp, tiff, plus iPhone HEIC. Videos: mp4, m4v, mov, wmv, avi, mpg.
- Videos are embedded, so big sources make a big .pptx. mp4 (H.264) plays best in PowerPoint.
- Dropbox will not zip folders over roughly 20 GB or 10,000 files (you get an error message).
- Files that cannot be read are skipped and listed when the build finishes.

## Run from source (any OS with Python 3.10+)
```
pip install -r requirements.txt
python slideshow_maker.py
```
