---
layout: page
permalink: /publications/
title: Publications
description: Papers, preprints and book chapters, newest first.
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<style>
  .abbr abbr.badge, .abbr abbr.badge a, .abbr abbr.badge div { color: #fff !important; }
  .cite-count { margin-top: 0.35rem; }
  .cite-count a {
    display: inline-block; font-size: 0.75rem; font-weight: 600; line-height: 1.6;
    padding: 0 0.55rem; border-radius: 0.3rem; background: #e8f0fe; color: #1a56b8;
  }
  .cite-count a:hover { background: #d2e3fc; text-decoration: none; }
  html[data-theme="dark"] .cite-count a { background: #1e3352; color: #a8c7fa; }
</style>

<p class="cite-summary">
  {{ site.data.citation_counts.total }} citations · h-index {{ site.data.citation_counts.h_index }}
  <span style="opacity: 0.7;">(Google Scholar and OpenAlex, updated {{ site.data.citation_counts.updated | date: "%B %Y" }}). See also
  <a href="https://scholar.google.com/citations?user=NUbu-DoAAAAJ">Google Scholar</a>.</span>
</p>

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">

{% bibliography %}

</div>

### Ongoing work

Manuscripts in preparation or under review. The code is already on GitHub.

- Evaluating small open-weight language models for radiology impression generation under different prompting strategies. [Code](https://github.com/marif561/LLMS_Radiology_Prompting)
- Content analysis of secure messages between patients and clinical teams. [Code](https://github.com/marif561/EPPC-Content-Analysis)
- DM-Lab-RAG-2026, our system for the TREC 2026 Retrieval-Augmented Generation track. [Code](https://github.com/marif561/TREC-RAG_2026)
- Using NLP to assess a web-based mindfulness intervention for international students in Mexico, a pilot randomized controlled study. [Code](https://github.com/marif561/Mindfulness_NLP)
- COVID-19 tweet classification with fine-tuned transformers and language models. [Code](https://github.com/marif561/LLM-COVID-19)
- AI methods to support mental health decision-making. [Code](https://github.com/marif561/Social-Learning-mental-health)
