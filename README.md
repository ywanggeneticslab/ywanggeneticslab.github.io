# ywanggeneticslab.github.io

Website for the **Wang Lab** at The Ohio State University (Department of Biomedical Informatics,
College of Medicine). A single-page static site — plain HTML/CSS/JS, no build step — served
directly by GitHub Pages at <https://ywanggeneticslab.github.io/>.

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

## Deploy (GitHub Pages)

Because it's plain static HTML, GitHub Pages serves it directly — no Actions or Jekyll build.
The repository is **`ywanggeneticslab/ywanggeneticslab.github.io`**; enable Pages under
**Settings → Pages → Source: Deploy from a branch → `main` / `root`**. The `.nojekyll` file
ensures the files are served as-is. The site is live at <https://ywanggeneticslab.github.io/>.

## Updating later

Edit files, preview locally, then:

```bash
git add -A
git commit -m "Update site"
git push
```
