# ywanglab.github.io

Website for the **Wang Lab** at The Ohio State University (Department of Biomedical Informatics,
College of Medicine). A single-page static site — plain HTML/CSS/JS, no build step — served
directly by GitHub Pages at <https://ywanglab.github.io/>.

## Editing

Everything lives in one page. To update content, edit the relevant section in
[`index.html`](index.html):

| Section | Where |
| --- | --- |
| Lab name / mission (hero) | `<section id="home">` |
| Research areas | `<section id="research">` |
| People (PI + openings) | `<section id="people">` |
| Publications | `<section id="publications">` |
| Resources / Software | `<section id="resources">` |
| News | `<section id="news">` |
| Join Us | `<section id="join">` |
| Contact | `<section id="contact">` |

Styles are in [`assets/css/style.css`](assets/css/style.css); nav behavior in
[`assets/js/main.js`](assets/js/main.js). The PI photo is `assets/img/ying-wang.jpg` and the CV
is `assets/pdf/CV_YWANG.pdf`. Search `index.html` for `TODO` to find the few items to fill in
(e.g., real software/repo links).

## Preview locally

No Ruby/Node/Docker needed. From this folder:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. (Or just open `index.html` in a browser.)

## Publish (first-time GitHub setup)

Because it's plain static HTML, GitHub Pages serves it directly — no Actions or Jekyll build.

1. Under the GitHub account/organization named **`ywanglab`**, create a public repository named
   exactly **`ywanglab.github.io`**.
2. From this folder:
   ```bash
   git remote add origin https://github.com/ywanglab/ywanglab.github.io.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages** and set **Source: Deploy from a branch → `main` /
   `root`**. The `.nojekyll` file ensures the files are served as-is.
4. The site goes live at <https://ywanglab.github.io/> within about a minute.

## Updating later

Edit files, preview locally, then:

```bash
git add -A
git commit -m "Update site"
git push
```
