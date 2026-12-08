# Personal Website

## How to edit
- **All text** (name, CV, lectures, travels): edit `data.js` only.
- **Profile photo**: save it as `images/profile.jpg`.
- **CV PDF**: save it as `files/CV.pdf`.
- **Travel photos**: each album is a folder in `images/travel/` (web-size photos, plus small copies in `thumbs/`). Albums and captions are listed under `albums` in `data.js`.
- **Lecture files** (slides/PDF): put them in `files/` and link them, e.g. `"Slides": "files/cs101-week1.pdf"`.

## Free hosting (GitHub Pages)
1. Create a free account at github.com.
2. Create a new public repository named `USERNAME.github.io`.
3. Upload all files in this folder (Add file → Upload files).
4. Settings → Pages → Source: "Deploy from a branch" → `main` / root → Save.
5. After 1–2 minutes the site is live at `https://USERNAME.github.io`.

Alternatives: Netlify (drag & drop the folder at app.netlify.com/drop), Cloudflare Pages, Firebase Hosting (Google).
