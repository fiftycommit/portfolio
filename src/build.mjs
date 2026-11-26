// Builds dist/ (French at /, English at /en/) from src/content.mjs, src/site.css and the kit in assets/.
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { fr, en, EMAIL, GITHUB } from './content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const css = await readFile(join(root, 'src/site.css'), 'utf8');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
const mail = `mailto:${EMAIL}`;
const ext = 'target="_blank" rel="noopener"';
const SITE = 'https://fiftycommit.github.io/portfolio/';

// One row per project in the app window; [slug, name, fr what, en what, fr state, en state, state class, year, image, initials tone]
const PROJECTS = [
  ['getstage', 'getStage', 'Recherche d’offres de stage', 'Internship offer search', 'En ligne', 'Live', 'is-you', '2026', 'getstage-dash', 1],
  ['keyo', 'Keyo', 'Alertes logement CROUS', 'Student housing alerts', 'En ligne', 'Live', 'is-you', '2025', 'keyo-home', 2],
  ['dutch', 'Dutch', 'Jeu de cartes multijoueur', 'Multiplayer card game', 'En ligne', 'Live', 'is-you', '2026', 'dutch', 3],
  ['loup', 'Loup', 'Loup-garou sur Discord', 'Werewolf on Discord', 'Bot', 'Bot', '', '2026', 'loup', 4],
  ['survie', 'Analyse Keyo', 'Survie des annonces', 'Listing survival', 'Notebook', 'Notebook', '', '2026', 'survie', 5],
  ['mayulu', 'MAYULU', 'Détection de fraude', 'Fraud detection', 'École', 'School', 'is-done', '2026', 'fraud', 1],
  ['sportparty', 'SportParty', 'Événements sportifs', 'Sports events', 'École', 'School', 'is-done', '2026', 'sportparty', 2],
  ['nautibus', 'Nautibus', 'Jeu géolocalisé', 'Location-based game', 'École', 'School', 'is-done', '2026', 'nautibus', 3],
  ['nuage', 'nuage', 'Portail de transferts', 'Transfer portal', 'Outil', 'Tool', '', '2026', 'nuage', 4],
  ['millebornes', 'Mille Bornes', 'Jeu de cartes en Java', 'Card game in Java', 'École', 'School', 'is-done', '2024', 'millebornes', 5],
];

function head(t, base) {
  return `<!doctype html>
<html lang="${t.lang}" data-type="software" data-radius="soft" data-ground="sand" data-buttons="solid" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:image" content="${SITE}share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#111111">
<link rel="canonical" href="${SITE}${t.path}">
<link rel="alternate" hreflang="fr" href="${SITE}">
<link rel="alternate" hreflang="en" href="${SITE}en/">
<meta name="site-kind" content="software">
<meta name="page-type" content="software">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400..700&family=Red+Hat+Text:wght@400..600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}assets/system.css">
<link rel="stylesheet" href="${base}assets/ui/cards.css">
<link rel="stylesheet" href="${base}assets/motion/motion.css">
<link rel="stylesheet" href="${base}assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="${base}assets/layout/layout.css">
<link rel="stylesheet" href="${base}assets/icons/icon.css">
<style>
:root {
  --p-bg: #111111; --p-surface: #1c1c1c; --p-ink: #f2f2f2; --p-muted: #8f8f8f;
  --p-accent: #a08672; --p-accent-ink: #111111; --p-action: #a08672; --p-action-ink: #111111;
  --p-inv-bg: #f2f2f2; --p-inv-surface: #e0e0e0; --p-inv-ink: #111111; --p-inv-muted: #5c5c5c;
  --p-inv-accent: #a08672; --p-inv-accent-ink: #111111; --p-inv-action: #a08672; --p-inv-action-ink: #111111;
  --font-display: "Red Hat Display", system-ui, sans-serif;
  --font-text: "Red Hat Text", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.025em;
  --display-tracking-xl: -0.035em;
}
</style>
<link rel="stylesheet" href="${base}assets/ui/base.css">
<link rel="stylesheet" href="${base}assets/ui/window/fragment.css">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script src="${base}assets/backgrounds/backgrounds.js"></script>
<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="${base}assets/moments/moments.js">
<link rel="modulepreload" href="${base}assets/moments/lib.js">
<link rel="modulepreload" href="${base}assets/moments/counter-rolls/moment.js">
<link rel="modulepreload" href="${base}assets/moments/marquee-row/moment.js">
<style>
${css}
</style>
</head>`;
}

const img = (base, key, alt, extra = '') => `<img src="${base}img/${key}.webp" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>`;

function nav(t, base) {
  const m = t.navMenu;
  const col = (title, items) => `<div class="menu-col span-3"><p class="t-label">${esc(title)}</p>${items.map(([h, n, s]) => `<a href="${h}">${esc(n)}<span>${esc(s)}</span></a>`).join('')}</div>`;
  return `<header class="nav">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">${esc(t.skip)}</a>
    <a class="nav__logo" href="#top"><span class="mark" data-mark="dots" aria-hidden="true"></span>Max Mbey</a>
    <nav class="nav__links" aria-label="${t.lang === 'fr' ? 'Principale' : 'Main'}">
      <div class="nav__item">
        <a class="nav__link" href="#projets">${esc(t.nav.projets)} <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="nav__menu">
          <div class="wrap grid">
            ${col(m.perso, m.items)}
            ${col(m.data, m.dataItems)}
            <a class="menu-card span-3 start-10" href="#getstage">
              <div class="panel">${img(base, 'getstage', '')}</div>
              <span class="t-card">${esc(m.card[0])}</span>
              <span class="t-small muted">${esc(m.card[1])}</span>
            </a>
          </div>
        </div>
      </div>
      <div class="nav__item"><a class="nav__link" href="#data">${esc(t.nav.data)}</a></div>
      <div class="nav__item"><a class="nav__link" href="#ecole">${esc(t.nav.ecole)}</a></div>
      <div class="nav__item"><a class="nav__link" href="#parcours">${esc(t.nav.parcours)}</a></div>
    </nav>
    <div class="nav__actions">
      <a class="nav__link" href="${t.other.href}" hreflang="${t.other.lang}" lang="${t.other.lang}">${esc(t.other.label)}</a>
      <a class="btn btn--primary" href="${mail}">${esc(t.action)}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="${esc(t.menu)}">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>`;
}

function hero(t, base) {
  const h = t.hero;
  return `<section class="hero hero--collage" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <h1 id="hero-h">${esc(h.h1)}</h1>
        <p class="hero__lead">${esc(h.lead)}</p>
        <div class="btn-row"><a class="btn btn--primary" href="${mail}">${esc(t.action)}${arrow}</a><a class="btn btn--secondary" href="#projets">${esc(t.see)}</a></div>
        <p class="hero__proof">${esc(h.proof)}</p>
      </div>
      <div class="hero__art span-6 start-7" role="img" aria-label="${esc(h.art)}">
        <div class="ly-piece ly-piece--main d-win" aria-hidden="true">
          <div class="d-win__bar"><span class="d-win__dots"><i></i><i></i><i></i></span><span>${esc(h.bar)}</span></div>
          <img class="d-win__shot" src="${base}img/getstage.webp" alt="" fetchpriority="high">
        </div>
        <div class="ly-piece ly-piece--note d-card" aria-hidden="true" data-ly-steps="700">
          <div class="d-card__row"><h5>${esc(h.card)}</h5><span class="d-chip" data-step data-step-at="4">${esc(h.chip)}</span></div>
          ${h.rows.map(([k, v], i) => `<div class="d-note__line${i === 2 ? ' is-best' : ''}" data-step><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}
        </div>
      </div>
    </div></div>
  </section>`;
}

function app(t, base) {
  const a = t.app;
  const fr = t.lang === 'fr';
  const rows = PROJECTS.map((p, i) => {
    const [slug, name, wf, we, sf, se, cls, year, , tone] = p;
    const initials = name.replace(/[^A-Za-zÀ-ÿ ]/g, '').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    return `<li class="ui-win__row" role="tab" id="tab-${slug}" aria-selected="${i === 0}" aria-controls="shot-${slug}" tabindex="${i === 0 ? 0 : -1}"><span class="ui-avatar" data-tone="${tone}" aria-hidden="true">${initials}</span><span class="ui-win__who">${esc(name)}</span><span class="ui-win__sub">${esc(fr ? wf : we)}</span><span class="ui-win__st ${cls}">${esc(fr ? sf : se)}</span><span class="ui-win__age">${year}</span></li>`;
  }).join('\n            ');
  const shots = PROJECTS.map((p, i) => `<div class="app__shot" id="shot-${p[0]}" role="tabpanel" aria-labelledby="tab-${p[0]}"${i ? ' hidden' : ''}>${img(base, p[8], `${p[1]} : ${fr ? p[2] : p[3]}`.replace(' : ', fr ? ' : ' : ': '))}</div>`).join('\n          ');
  return `<section class="section" id="projets" aria-labelledby="projets-h">
    <div class="wrap">
      <div class="grid">
        <h2 id="projets-h" class="span-5">${esc(a.h2)}</h2>
        <p class="span-6 start-7 app__intro">${esc(a.p)}</p>
      </div>
      <div class="ui app fill" aria-label="${esc(a.label)}">
        <div class="app__pane app__pane--list">
          <div class="ui ui-panel ui-win">
            <div class="ui-win__bar">
              <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="ui-win__crumb">${esc(a.crumb[0])} <i>/</i> <b>${esc(a.crumb[1])}</b></span>
              <span class="ui-spacer"></span>
            </div>
            <div class="ui-win__body">
              <div class="ui-win__side" aria-hidden="true">
                ${a.side.map((s, i) => `<span class="ui-win__nav${i === 0 ? ' is-on' : ''}"><span class="ui-win__hash">#</span>${esc(s)}</span>`).join('')}
              </div>
              <div class="ui-win__main">
                <div class="ui-win__cols" aria-hidden="true">${a.cols.map(c => `<span>${esc(c)}</span>`).join('')}</div>
                <ul class="ui-win__rows" role="tablist" aria-orientation="vertical" aria-label="${esc(a.h2)}">
            ${rows}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="app__pane app__pane--open">
          ${shots}
        </div>
      </div>
    </div>
  </section>`;
}

function getstage(t, base) {
  const g = t.getstage;
  return `<section class="section" id="getstage" aria-labelledby="getstage-h">
    <div class="wrap">
      <div class="grid split-layout">
        <div class="span-5 stack-5 split__text">
          <h2 id="getstage-h">${esc(g.h2)}</h2>
          <p class="t-lead">${esc(g.p)}</p>
          <div class="facts">${g.facts.map(f => `<p>${esc(f)}</p>`).join('')}</div>
          <p>${esc(g.admit)}</p>
          <a class="link" href="https://getstage.tech" ${ext}>${esc(g.link)}</a>
        </div>
        <div class="frame frame--split frame--fill frame--lit span-6 start-7">
          <div class="stage stage--fade-br"><div class="at-corner to-edge shot-win">${img(base, 'getstage-2', g.alt)}</div></div>
        </div>
      </div>
    </div>
  </section>`;
}

function keyo(t, base) {
  const k = t.keyo;
  const keys = ['keyo-notif', 'keyo-config', 'keyo-home', 'keyo-speed'];
  const card = (i) => `<article class="card card--row card--open m-nolift span-6">
            <h3>${esc(k.cards[i][0])}</h3>
            <p>${esc(k.cards[i][1])}</p>
            <div class="panel panel--shot${i < 2 ? ' panel--phone' : ''}">${img(base, keys[i], k.alts[i])}</div>
          </article>`;
  return `<section class="section g2" id="keyo" aria-labelledby="keyo-h">
    <div class="wrap">
      <div class="group">
        <div class="section-head"><h2 id="keyo-h">${esc(k.h2)}<span class="muted">${esc(k.muted)}</span></h2></div>
        <div class="grid">${card(0)}${card(1)}</div>
      </div>
      <div class="grid">${card(2)}${card(3)}</div>
    </div>
  </section>`;
}

function chiffres(t) {
  const c = t.chiffres;
  return `<section class="section" id="chiffres" aria-labelledby="chiffres-h">
    <div class="wrap">
      <div class="grid statement">
        <div class="span-5 stack-5"><h2 id="chiffres-h">${esc(c.h2)}</h2><p class="t-lead">${esc(c.p)}</p></div>
        <div class="span-6 start-7 figures" data-moment="counter-rolls">
          ${c.stats.map(([n, l]) => `<div class="figures__row"><p class="t-stat">${esc(n)}</p><p>${esc(l)}</p></div>`).join('\n          ')}
        </div>
      </div>
    </div>
  </section>`;
}

function chapter(t, base, id, key, ground) {
  const c = t[id];
  const link = id === 'dutch' ? `<a class="link" href="https://dutch-game.me" ${ext}>${esc(c.link)}</a>` : '';
  return `<section class="section${ground ? ' ground-surface' : ''}" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <div class="grid">
        <h2 id="${id}-h" class="span-5">${esc(c.h2)}</h2>
        <div class="span-6 start-7 stack-4"><p class="t-lead">${esc(c.p)}</p>${link}</div>
      </div>
      <div class="frame frame--hero chapter__frame">${img(base, key, c.alt)}</div>
      <div class="grid chapter__names">${c.names.map(([n, l]) => `<div class="span-3"><p class="chapter__name">${esc(n)}</p><p class="muted">${esc(l)}</p></div>`).join('')}</div>
    </div>
  </section>`;
}

function data(t, base) {
  const d = t.data;
  const keys = ['survie', 'shap', 'apparitions', 'datamining'];
  const card = (cls, title, body, key, alt) => `<article class="card card--row m-nolift ${cls}">
            <h3>${esc(title)}</h3><p>${esc(body)}</p>
            <a class="panel panel--flush panel--figure" href="${base}img/${key}.webp">${img(base, key, alt)}</a>
          </article>`;
  return `<section class="section g2" id="data" aria-labelledby="data-h">
    <div class="wrap">
      <div class="group">
        <div class="section-head"><h2 id="data-h">${esc(d.h2)}<span class="muted">${esc(d.muted)}</span></h2></div>
        <div class="grid data-grid">
          ${card('data--wide', d.wide[0], d.wide[1], 'fraud', d.alts[0])}
          ${card('data--small', d.small[0][0], d.small[0][1], keys[0], d.alts[1])}
        </div>
      </div>
      <div class="grid data-grid">
        ${[1, 2, 3].map(i => card('data--small', d.small[i][0], d.small[i][1], keys[i], d.alts[i + 1])).join('\n        ')}
      </div>
    </div>
  </section>`;
}

function outils(t, base) {
  const o = t.outils;
  const rows = entries => `<ul class="rows">${entries.map(([name, description, tech, url]) => `<li><span class="rows__name">${url ? `<a href="${esc(url)}">${esc(name)}</a>` : esc(name)}</span><span class="rows__value muted">${esc(tech)}</span><p>${esc(description)}</p></li>`).join('')}</ul>`;
  return `<section class="section g2" id="outils" aria-labelledby="outils-h">
    <div class="wrap">
      <div class="group">
        <div class="section-head"><h2 id="outils-h">${esc(o.h2)}</h2></div>
        <div class="tool-list">${rows(o.rows.slice(0, 3))}${rows(o.rows.slice(3))}</div>
      </div>
      <div class="group">
        <div class="tool-list">${rows(o.extras.slice(0, 3))}${rows(o.extras.slice(3))}</div>
        <div class="tool-shots">${img(base, 'snake', t.lang === 'fr' ? 'Partie de Snake' : 'Snake in play')}${img(base, 'morpion', t.lang === 'fr' ? 'Partie de Morpion' : 'Tic-Tac-Toe in play')}</div>
        <div class="tools">
          <p class="t-label muted">${esc(o.marquee)}</p>
          <div data-moment="marquee-row" data-moment-opts='{"speed": 32}' data-edge-free>
            <ul class="mo-mq__track">${o.tools.map(w => `<li>${esc(w)}</li>`).join('')}</ul>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function ecole(t, base) {
  const e = t.ecole;
  const keys = ['sportparty', 'nautibus', 'robot', 'millebornes'];
  return `<section class="section g2" id="ecole" aria-labelledby="ecole-h">
    <div class="wrap">
      <div class="group">
        <div class="section-head"><h2 id="ecole-h">${esc(e.h2)}<span class="muted">${esc(e.muted)}</span></h2></div>
        <div class="grid">${[0, 1].map(i => tile(e, base, keys, i)).join('')}</div>
      </div>
      <div class="group">
        <div class="grid">${[2, 3].map(i => tile(e, base, keys, i)).join('')}</div>
        <p class="ecole__more">${esc(e.more)}</p>
      </div>
    </div>
  </section>`;
}
const tile = (e, base, keys, i) => `<article class="tile span-6">
            <div class="tile__media">${img(base, keys[i], e.alts[i])}</div>
            <div class="tile__head"><h3>${esc(e.tiles[i][0])}</h3><span class="muted t-small">${esc(e.tiles[i][1])}</span></div>
            <p>${esc(e.tiles[i][2])}</p>
          </article>`;

function parcours(t, base) {
  const p = t.parcours;
  return `<section class="section" id="parcours" aria-labelledby="parcours-h">
    <div class="wrap">
      <div class="section-head section-head--row"><h2 id="parcours-h">${esc(p.h2)}</h2><a class="link" href="${GITHUB}" ${ext}>${esc(p.link)}</a></div>
      <div class="grid split-layout background-grid">
        <div class="frame frame--split frame--fill span-5">${img(base, 'robot-vision', p.alt, 'class="frame__img"')}</div>
        <ol class="rail span-6 start-7">${p.steps.map(([date, title, line]) => `<li>
            <p class="t-label muted">${esc(date)}</p>
            <h3 class="t-card">${esc(title)}</h3>
            <p>${esc(line)}</p>
          </li>`).join('')}</ol>
      </div>
    </div>
  </section>`;
}

function footer(t) {
  const c = t.close;
  return `<footer class="footer closing footer--statement" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        <h2 id="close-h">${esc(c.h2)}</h2>
        <p>${esc(c.p)}</p>
      </div>
      <a class="btn btn--primary btn--xl btn--wide" href="${mail}">${esc(t.action)}${arrow}</a>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-6 stack-4">
          <a class="nav__logo" href="#top"><span class="mark" data-mark="dots" aria-hidden="true"></span>Max Mbey</a>
          <p class="footer__lede">${esc(c.lede)}</p>
        </div>
        ${c.cols.map(([h, links]) => `<div class="span-2 footer__col"><h3>${esc(h)}</h3><ul>${links.map(([href, l]) => `<li><a href="${href}"${href.startsWith('http') ? ' ' + ext : ''}>${esc(l)}</a></li>`).join('')}</ul></div>`).join('\n        ')}
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 Max Mbey</span>
        <span>${esc(c.legal)}</span>
      </div>
    </div>
  </div>
</footer>`;
}

function page(t) {
  const base = t.path ? '../' : '';
  return `${head(t, base)}
<body>
<!-- type: software
     deal: hero collage, nav nav-mega, close close-type, footer footer-statement, rhythm surface-pairs, buttons solid, mark dots
     moments: counter-rolls (#chiffres), marquee-row (#outils) -->
${nav(t, base)}
<main id="top">
  ${hero(t, base)}
  ${app(t, base)}
  ${getstage(t, base)}
  ${keyo(t, base)}
  ${chiffres(t)}
  ${chapter(t, base, 'dutch', 'dutch-2', true)}
  ${chapter(t, base, 'loup', 'loup', true)}
  ${data(t, base)}
  ${outils(t, base)}
  ${ecole(t, base)}
  ${parcours(t, base)}
</main>
${footer(t)}
<script type="module" src="${base}assets/system.js"></script>
<script type="module" src="${base}assets/motion/motion.js"></script>
<script type="module" src="${base}assets/layout/layout.js"></script>
</body>
</html>
`;
}

await rm(dist, { recursive: true, force: true });
await mkdir(join(dist, 'en'), { recursive: true });
// ne publier ni les demos ni les images du kit
const KIT = ['system.css', 'system.js', 'ui/base.css', 'ui/cards.css', 'ui/ui.js', 'ui/window/fragment.css',
  'motion/motion.css', 'motion/motion.js', 'backgrounds/backgrounds.css', 'backgrounds/backgrounds.js',
  'layout/layout.css', 'layout/layout.js', 'icons/icon.css', 'moments/moments.js', 'moments/lib.js'];
for (const name of ['counter-rolls', 'marquee-row']) {
  KIT.push(`moments/${name}/moment.js`, `moments/${name}/moment.css`);
}
for (const path of KIT) await cp(join(root, 'assets', path), join(dist, 'assets', path));
await cp(join(root, 'src/img'), join(dist, 'img'), { recursive: true });
await cp(join(root, 'src/static'), dist, { recursive: true });
await writeFile(join(dist, 'index.html'), page(fr));
await writeFile(join(dist, 'en/index.html'), page(en));
console.log('built dist/index.html and dist/en/index.html');
