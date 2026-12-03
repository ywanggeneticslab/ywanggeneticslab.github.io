# ywanggeneticslab.github.io

Website for the **Wang Lab** (Statistical Genetics & Computational Genomics), currently at The
Ohio State University, Department of Biomedical Informatics, College of Medicine. A single-page
static site — plain HTML/CSS/JS, no build step — served directly by GitHub Pages at
<https://ywanggeneticslab.github.io/>.

## Editing

Everything lives in one page. To update content, edit the relevant section in
[`index.html`](index.html):

| Section | Where |
| --- | --- |
| Headline, mission, Discover/Predict/Generalize/Translate pillars | `<section id="home">` |
| Scientific framework + four research programs | `<section id="research">` |
| Flagship projects | `<section id="projects">` |
| PI profile, training/honors, research arc, lab members | `<section id="people">` |
| Research highlights + publication list | `<section id="publications">` |
| Software & resources (status pills) | `<section id="software">` |
| Collaborations | `<section id="collaborate">` |
| News | `<section id="news">` |
| Join Us | `<section id="join">` |
| Contact | `<section id="contact">` |

Styles are in [`assets/css/style.css`](assets/css/style.css) (navy/teal palette defined as CSS
variables at the top); nav behavior in [`assets/js/main.js`](assets/js/main.js). The PI photo is
`assets/img/ying-wang.jpg`.

**Icons** are inline SVG `<symbol>`s at the top of `index.html`, used as
`<svg class="icon"><use href="#i-NAME"/></svg>`.

**Software:** no tool is released yet, so every entry shows an "In development" / "Planned"
status and no link. When a tool goes public, change its status to "Available" and add Code /
Docs / Cite links.

**Profile links:** ORCID, GitHub and CV links are stubbed in a comment under the PI bio. Fill in
the real URLs and uncomment.

**Projects:** keep descriptions high-level. Do not post unpublished or embargoed results.

Social sharing (Open Graph / Twitter card) metadata lives in `<head>`. If you edit the page
`description`, update the `og:description` / `twitter:description` copies too — they are
intentionally identical.

## Planned updates

- **When the University of Toronto appointment is effective:** update the hero PI line, PI
  affiliation, Contact address/email, Join Us graduate pathways, footer, and `<head>` metadata;
  add the SHN affiliation. Add any Canada Research Chair title only once it is formally announced.
- As the lab grows: split into separate pages (Research / People / Publications / …), give each
  flagship project its own page, add lab members/alumni, and add an "Independent lab
  publications" group at the top of the publication list.
- Consider a short custom domain (still hosted on GitHub Pages) for continuity across
  institutions.

## Preview locally

No Ruby/Node/Docker needed. From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. (Or just open `index.html` in a browser.)

## Deploy (GitHub Pages)

Because it's plain static HTML, GitHub Pages serves it directly — no Actions or Jekyll build.
The repository is **`ywanggeneticslab/ywanggeneticslab.github.io`**; Pages is configured as
**Settings → Pages → Source: Deploy from a branch → `main` / `root`**. The `.nojekyll` file
ensures the files are served as-is.

## Updating later

Edit files, preview locally, then:

```bash
git add -A
git commit -m "Update site"
git push
```
