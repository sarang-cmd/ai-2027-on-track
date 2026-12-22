# AI 2027 on Track

A sourced audit of how on track the world is to the AI 2027 scenario, as of 21 December 2026.

Live site: https://sarang-cmd.github.io/ai-2027-on-track/

## Paper

A formal preprint based on the audit and the site data.

- PDF: [paper/paper.pdf](paper/paper.pdf) (17 pages)
- Live PDF: https://sarang-cmd.github.io/ai-2027-on-track/paper/paper.pdf
- LaTeX source: [paper/main.tex](paper/main.tex) (single file, standard `article` class with `geometry` and `hyperref`, 39 numbered references)
- arXiv metadata: [paper/arxiv-meta.txt](paper/arxiv-meta.txt)

Title: How on Track Is the World to AI 2027? A Sourced Milestone Audit of the AI 2027 Scenario Against the Public Record, December 2026

Author: Sarang Batra (Independent researcher)

Date: December 2026

Suggested arXiv categories: cs.CY (primary, Computers and Society), cs.AI (secondary, Artificial Intelligence)

The paper rates 24 dated milestones from the AI 2027 scenario as Ahead, On track, Behind or Too early to tell. Twenty-three are scored on a 100, 70, 30 point rubric; the overall rating is 60 out of 100, with 69 for the core trajectory of 11 capability and compute milestones and 53 for 12 milestones covering institutions, markets, defence and Chinese politics. Its thesis is that the core of the scenario is on track and the world around it is behind.

To rebuild the PDF:

```
cd paper
pdflatex main.tex
pdflatex main.tex
cp main.pdf paper.pdf
```

## Site

The live site is a static page served by GitHub Pages from the repository root:

- `index.html`: page structure and text
- `js/data.js`: milestones, ratings, sources and score arithmetic
- `js/site.js`: rendering, charts and the timeline
- `css/site.css`: styles
- `favicon.svg`: icon

## Repository contents

- `paper/`: LaTeX source, compiled PDF, arXiv metadata
- `index.html`, `js/`, `css/`, `favicon.svg`: the published site
- `.nojekyll`: serves all static files through GitHub Pages
- Research notes, drafts and design notes are kept locally and are not published in this repository.

## Data and sources

All facts, scenario forecasts and ratings behind the site and the paper are stored in `js/data.js`, with links to the public sources. The audit date is 21 December 2026. The latest market figures use the S&P 500 close of Friday 18 December 2026.
