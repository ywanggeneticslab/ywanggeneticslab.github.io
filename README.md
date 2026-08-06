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
| News | `<section id="news">` |
| Join Us | `<section id="join">` |
| Contact | `<section id="contact">` |

Styles are in [`assets/css/style.css`](assets/css/style.css); nav behavior in
[`assets/js/main.js`](assets/js/main.js). The PI photo is `assets/img/ying-wang.jpg` and the CV
is `assets/pdf/CV_YWANG.pdf`.

A **Resources & Software** section exists but is commented out in `index.html` (search for
`RESOURCES / SOFTWARE`) — it was hidden because its only entry, GATE-GENE, had no public
repository or paper to link to yet. To bring it back, uncomment the section, replace
`REPLACE_WITH_REAL_URL` with the real link, and uncomment the matching `Resources` item in the
nav menu.

Social sharing (Open Graph / Twitter card) metadata lives in `<head>`. If you edit the page
`description`, update the `og:description` / `twitter:description` copies too — they are
intentionally identical.

## Preview locally

No Ruby/Node/Docker needed. From this folder:

```bash
python3 -m http.server 8000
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
