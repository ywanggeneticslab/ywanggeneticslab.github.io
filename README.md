# ywanggeneticslab.github.io

Website for the **Wang Lab** (Statistical Genetics & Computational Genomics), currently at The
Ohio State University, Department of Biomedical Informatics, College of Medicine. A small
multi-page static site — plain HTML/CSS/JS, no build step — served directly by GitHub Pages at
<https://ywanggeneticslab.github.io/>.

## Editing

| Page | File |
| --- | --- |
| Home: mission, four research themes, selected research, latest news, join invitation | `index.html` |
| Research landing: two limitations, disease-course figure, Discover → Understand → Predict framework linking the four themes | `research.html` |
| Theme 01 · Disease trajectories (GATE-GENE, GBMI longitudinal) | `research-trajectories.html` |
| Theme 02 · Population diversity (multi-ancestry PRS, GBMI PRS, All of Us) | `research-diversity.html` |
| Theme 03 · Integrative genomics and multi-omics | `research-integrative.html` |
| Theme 04 · Dynamic prediction and AI for health (longitudinal PRS) | `research-ai.html` |
| PI, lab members, collaborators & friends | `people.html` |
| Preprints and peer-reviewed papers | `publications.html` |
| GATE-GENE, longitudinal PRS, GBMI PRS | `resources.html` |
| News | `news.html` |
| Join Us (Toronto pathway) | `join.html` |
| Contact | `contact.html` |

**The header and footer are repeated in every page.** When changing the nav, footer or funding
line, update all twelve files (a find-and-replace across `*.html` works). Mark the current page
in the nav with `aria-current="page"`; theme pages mark "Research".

Styles are in [`assets/css/style.css`](assets/css/style.css) (palette and font stacks are CSS
variables at the top); the mobile menu is in [`assets/js/main.js`](assets/js/main.js). Pages
use `assets/img/ying-wang-480.jpg`; the full-size photo is only for social-sharing previews.

Content rules:
- State attribution in the wording, not with labels: "We developed…" (lab-led), "As part of
  GBMI, we contribute…" (collaborative), "We are extending…" (future directions). GBMI
  longitudinal genetics is collaborative; do not present it as lab-led. Do not describe planned
  data access, cohorts or infrastructure as already in place.
- The longitudinal PRS project links to its GitHub repository; do not link the phenome-derived
  PRS / social determinants preprint as if it were the longitudinal PRS manuscript.
- Resources lists only publicly accessible links. Add GATE-GENE code once the repository is public.
- Publications: reverse chronological; bold lab members (PI and trainees); `†` (senior/co-senior) goes only on lab members'
  names; other authors are not marked. Corresponding authorship is not marked.
- Keep the nav to eight items (Home plus seven sections). With more, raise the 980px
  menu-collapse breakpoint in `style.css`.
- When adding or renaming a page, update `sitemap.xml`.
- `index.html` forwards old single-page anchors (`/#research`, `/#publications`, …) to the
  matching pages; keep that map in step if pages are renamed.

## Planned updates

- **January 2027 (U of T appointment effective):** remove the "Moving to Toronto" announcement
  strip (in `index.html`), make UTSC / Cell & Systems Biology the primary affiliation in the hero PI line, People,
  Contact, footer and `<head>` metadata, and retire OSU contact details. Add SHN only when
  public. Add a Canada Research Chair title only after its formal announcement.
- When GATE-GENE code is public: add a Code link on `resources.html` and `research-trajectories.html`.
- As the lab grows: individual project pages, trainee profiles, paper-associated code/data
  links (Paper · Code · Data), original figures or graphical abstracts.
- Consider a short custom domain (still hosted on GitHub Pages).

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
