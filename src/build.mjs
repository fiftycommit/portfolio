import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { fr, en, EMAIL, GITHUB, LINKEDIN } from './content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const site = 'https://fiftycommit.github.io/portfolio/';
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const mail = `mailto:${EMAIL}`;

// Garder le ratio des fichiers avant même que le navigateur les ait chargés.
const images = {
  apparitions: [1000, 364], datamining: [1000, 410], dutch: [1400, 876], 'dutch-2': [1920, 840],
  fraud: [1290, 496], getstage: [1400, 875], 'getstage-2': [1400, 875], 'getstage-dash': [1400, 876],
  'keyo-config': [900, 810], 'keyo-home': [1400, 876], 'keyo-notif': [900, 810], 'keyo-speed': [1400, 718],
  loup: [1920, 1200], millebornes: [1400, 910], morpion: [1000, 626], nautibus: [1400, 876], nuage: [1400, 876],
  robot: [1200, 900], 'robot-vision': [1000, 750], shap: [1000, 784], snake: [1400, 876], sportparty: [1400, 876], survie: [1000, 600],
};

function picture(base, key, alt, eager = false) {
  const [width, height] = images[key];
  const src = `${base}img/${key}.webp`;
  return `<a class="picture" href="${src}"><img src="${src}" alt="${esc(alt)}" width="${width}" height="${height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></a>`;
}

function details(label, content) {
  return `<details><summary>${esc(label)}</summary><div class="details-body">${content}</div></details>`;
}

function notes(entries) {
  return `<dl class="notes">${entries.map(([term, definition]) => `<div><dt>${esc(term)}</dt><dd>${esc(definition)}</dd></div>`).join('')}</dl>`;
}

function header(t) {
  return `<a class="skip" href="#top">${esc(t.skip)}</a>
  <header class="wrap masthead">
    <div class="signature"><h1>Max Mbey</h1><p>${esc(t.identity)}</p></div>
    <nav aria-label="${esc(t.navigation)}" class="nav">
      <a href="#getstage">${esc(t.nav.projets)}</a>
      <a href="#data">${esc(t.nav.data)}</a>
      <a href="#ecole">${esc(t.nav.ecole)}</a>
      <a href="#outils">${esc(t.outils.nav)}</a>
      <a href="#contact">${esc(t.nav.stage)}</a>
      <a href="${t.other.href}" hreflang="${t.other.lang}" lang="${t.other.lang}">${esc(t.other.label)}</a>
    </nav>
  </header>`;
}

function getstage(t, base) {
  const { getstage: project, benchmark } = t;
  // Comptages du banc d’essai sur les 195 questions avec une offre pertinente indexée.
  const found = [148, 124, 152];
  return `<article id="getstage">
    <div class="benchmark">
      <div class="wrap benchmark-layout">
        <div>
          <p class="project-label">getStage / ${esc(project.label)}</p>
          <h2>${esc(benchmark.title)}</h2>
          <p class="benchmark-note">${esc(benchmark.note)}</p>
        </div>
        <figure class="rank-figure">
          <figcaption>${esc(benchmark.caption)}</figcaption>
          <dl class="ranking">${benchmark.methods.map((label, i) => `<div class="ranking-row">
            <dt>${esc(label)}</dt><dd><span class="bar" aria-hidden="true"><span style="width:${found[i] / 195 * 100}%"></span></span><span class="score">${found[i]} / 195</span></dd>
          </div>`).join('')}</dl>
        </figure>
      </div>
    </div>
    <div class="wrap lead-project">
      <div class="prose">
        <p class="lede">${esc(project.p)}</p>
        <ul class="facts">${project.facts.map(fact => `<li>${esc(fact)}</li>`).join('')}</ul>
        <a href="https://getstage.tech">${esc(project.link)}</a>
      </div>
      <figure>${picture(base, 'getstage', project.searchAlt, true)}<figcaption>${esc(project.caption)}</figcaption></figure>
      ${details(t.screens, `<div class="image-pair">${picture(base, 'getstage-2', project.alt)}${picture(base, 'getstage-dash', project.dashboardAlt)}</div>`)}
    </div>
  </article>`;
}

function keyo(t, base) {
  const { keyo: project, data } = t;
  return `<article class="wrap section keyo" id="keyo">
    <header class="section-title"><h2>${esc(project.h2)}</h2><a href="https://connectkeyo.app">${esc(project.link)}</a></header>
    <div class="keyo-layout">
      <div class="prose">
        <h3>${esc(project.finding)}</h3>
        <p>${esc(data.small[0][1])}</p>
        <p>${esc(project.muted)} ${esc(project.cards[0][1])}</p>
        ${notes(project.stats)}
      </div>
      <figure class="plot">${picture(base, 'survie', data.alts[1])}<figcaption>${esc(data.small[0][0])}</figcaption></figure>
    </div>
    ${details(project.more, `<div class="image-pair">${['keyo-notif', 'keyo-config', 'keyo-home', 'keyo-speed'].map((key, i) => `<figure>${picture(base, key, project.alts[i])}<figcaption><strong>${esc(project.cards[i][0])}</strong> ${esc(project.cards[i][1])}</figcaption></figure>`).join('')}</div>`)}
  </article>`;
}

function games(t, base) {
  return `<section class="games-band">
    <div class="wrap section">
      <h2>${esc(t.games)}</h2>
      <div class="games-layout">
        <article id="dutch">
          <h3>${esc(t.dutch.h2)}</h3>
          <p>${esc(t.dutch.p)}</p>
          <figure>${picture(base, 'dutch-2', t.dutch.alt)}</figure>
          ${notes(t.dutch.names)}
          <p><a href="https://dutch-game.me">${esc(t.dutch.link)}</a></p>
          ${details(t.screens, picture(base, 'dutch', t.dutch.settingsAlt))}
        </article>
        <article id="loup">
          <h3>${esc(t.loup.h2)}</h3>
          <p>${esc(t.loup.p)}</p>
          <figure>${picture(base, 'loup', t.loup.alt)}<figcaption>${esc(t.loup.caption)}</figcaption></figure>
          ${notes(t.loup.names)}
        </article>
      </div>
    </div>
  </section>`;
}

function notebooks(t, base) {
  const d = t.data;
  const entries = [
    ['fraud', d.wide, d.alts[0]], ['shap', d.small[1], d.alts[2]],
    ['apparitions', d.small[2], d.alts[3]], ['datamining', d.small[3], d.alts[4]],
  ];
  return `<section class="wrap section" id="data">
    <header class="section-title"><h2>${esc(d.h2)}</h2><a href="https://github.com/fiftycommit/MAYULU">${esc(d.repo)}</a></header>
    <div class="notebook-list">${entries.map(([key, [title, body], alt]) => `<article class="notebook-entry">
      <div class="prose"><h3>${esc(title)}</h3><p>${esc(body)}</p></div>
      <figure class="plot">${picture(base, key, alt)}</figure>
    </article>`).join('')}</div>
  </section>`;
}

function school(t, base) {
  const s = t.ecole;
  const keys = ['sportparty', 'nautibus', 'robot', 'millebornes'];
  return `<section class="wrap section" id="ecole">
    <header class="section-title"><h2>${esc(s.h2)}</h2><p>${esc(s.muted)}</p></header>
    <div class="school-layout">${s.tiles.map(([name, stack, body], i) => `<article>
      <h3>${esc(name)}</h3>
      <p>${esc(body)}</p>
      <p class="caption">${esc(stack)}</p>
      ${picture(base, keys[i], s.alts[i])}
      ${i === 2 ? details(s.camera, picture(base, 'robot-vision', s.cameraAlt)) : ''}
    </article>`).join('')}</div>
    <p class="school-more">${esc(s.more)}</p>
  </section>`;
}

function tools(t, base) {
  const o = t.outils;
  return `<section class="wrap section" id="outils">
    <h2>${esc(o.h2)}</h2>
    <dl class="project-index">${[...o.rows, ...o.extras].map(([name, body, stack, url, preview]) => `<div>
      <dt>${url ? `<a href="${esc(url)}">${esc(name)}</a>` : esc(name)}</dt>
      <dd>${esc(body)}${preview === 'nuage' ? details(t.screens, picture(base, 'nuage', o.nuageAlt)) : ''}${preview === 'games' ? details(t.screens, `<div class="image-pair">${picture(base, 'snake', 'Snake')}${picture(base, 'morpion', o.morpionAlt)}</div>`) : ''}</dd>
      <dd class="caption">${esc(stack)}</dd>
    </div>`).join('')}</dl>
  </section>`;
}

function footer(t) {
  return `<footer class="contact-band" id="contact">
    <div class="wrap section contact-layout">
      <div><h2>${esc(t.close.h2)}</h2><p>${esc(t.close.p)}</p>
        <ul class="contact-links"><li><a href="${mail}">${esc(t.action)}</a></li><li><a href="${GITHUB}">GitHub</a></li><li><a href="${LINKEDIN}">LinkedIn</a></li></ul>
      </div>
      <section id="parcours"><h3>${esc(t.parcours.h2)}</h3>
        <ol class="education">${t.parcours.steps.map(([date, title, place]) => `<li><span>${esc(date)}</span><div><strong>${esc(title)}</strong><p>${esc(place)}</p></div></li>`).join('')}</ol>
      </section>
    </div>
  </footer>`;
}

function page(t) {
  const base = t.path ? '../' : './';
  const canonical = site + t.path;
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<meta name="theme-color" content="#e8ebf6">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:image" content="${site}share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="fr" href="${site}">
<link rel="alternate" hreflang="en" href="${site}en/">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${base}site.css">
</head>
<body>
${header(t)}
<main id="top" tabindex="-1">
${getstage(t, base)}
${keyo(t, base)}
${games(t, base)}
${notebooks(t, base)}
${school(t, base)}
${tools(t, base)}
</main>
${footer(t)}
</body>
</html>`;
}

await rm(dist, { recursive: true, force: true });
await mkdir(join(dist, 'en'), { recursive: true });
await cp(join(root, 'src/img'), join(dist, 'img'), { recursive: true });
await cp(join(root, 'src/static'), dist, { recursive: true });
await cp(join(root, 'src/site.css'), join(dist, 'site.css'));
await writeFile(join(dist, 'index.html'), page(fr));
await writeFile(join(dist, 'en/index.html'), page(en));
console.log('dist/index.html, dist/en/index.html');
