# marif561.github.io

Personal academic website of Muhammad Arif, built with Jekyll and the
[al-folio](https://github.com/alshedivat/al-folio) theme.

The site source lives on the `source` branch. Pushing to `source` runs the
GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds the site
and publishes the result to the `main` branch, which GitHub Pages serves.

## Editing

- Home page text: `_pages/about.md`
- News: one file per item in `_news/`
- Publications: `_bibliography/papers.bib` (add `selected = {true}` to show a paper on the home page)
- Short CV: `_data/cv.yml`
- Teaching: `_pages/teaching.md`
- Profile links: `_data/socials.yml`
- Photo: `assets/img/prof_pic.jpg`

## Running locally

```bash
bundle install
bundle exec jekyll serve
```

The theme is released under the MIT license (see `LICENSE`).
