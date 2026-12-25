---
layout: page
permalink: /photos/
title: Photos
description: A few moments from conferences and travel.
nav: true
nav_order: 5
---

<style>
  .photo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem; align-items: start; }
  .photo-grid img { width: 100%; height: auto; }
  .photo-grid figcaption { text-align: center; font-size: 0.9rem; }
</style>

<div class="photo-grid">
{% include figure.liquid loading="lazy" path="assets/img/codata_award.jpg" class="img-fluid rounded z-depth-1" avoid_scaling=true zoomable=true alt="Muhammad Arif receiving the Best Paper Award certificate at the CODATA 2019 conference in Beijing" caption="Best Paper Award, CODATA 2019, Beijing" %}
{% include figure.liquid loading="lazy" path="assets/img/conference_selfie.jpg" class="img-fluid rounded z-depth-1" avoid_scaling=true zoomable=true alt="Muhammad Arif with two fellow participants at an event in 2020" caption="With fellow participants, 2020" %}
{% include figure.liquid loading="lazy" path="assets/img/capitol.jpg" class="img-fluid rounded z-depth-1" avoid_scaling=true zoomable=true alt="Muhammad Arif sitting on the steps of the US Capitol in Washington, DC" caption="Washington, DC" %}
</div>
