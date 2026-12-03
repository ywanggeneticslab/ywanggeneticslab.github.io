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
| Headline, mission, hero figure | `<section id="home">` |
| Susceptibility vs progression figure, two challenges, flagship projects, vision, collaborations | `<section id="research">` |
| PI profile, honors, profile links | `<section id="people">` |
| Preprints + published articles (verified against Crossref) | `<section id="publications">` |
| Methods & Resources | `<section id="methods">` |
| News | `<section id="news">` |
| Join Us | `<section id="join">` |
| Contact | `<section id="contact">` |

Styles are in [`assets/css/style.css`](assets/css/style.css) (navy/teal palette and serif/sans
font stacks defined as CSS variables at the top); nav behavior in
[`assets/js/main.js`](assets/js/main.js). The page shows `assets/img/ying-wang-480.jpg`; the
full-size `ying-wang.jpg` is used only for social-sharing previews.

Keep the primary nav to seven items or fewer. Projects and Collaborations live inside Research
(`#projects`, `#collaborations` anchors).

**Methods & Resources:** GATE-GENE is marked "In development". When software is public, replace
the badge with Code / Docs / Cite links. Add the GATE-GENE preprint to the Preprints list (a
placeholder comment marks the spot).

**Profile links:** a CV link is stubbed in a comment under the PI bio; add `assets/pdf/CV.pdf`
and uncomment.

**Collaborators:** Dr. Wei Zhou's affiliation is omitted until it can be verified (see the
comment in the Collaborations block).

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
