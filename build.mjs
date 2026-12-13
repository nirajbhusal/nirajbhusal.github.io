#!/usr/bin/env node
/**
 * Builds the site from content/site.mjs. No dependencies: Node 18 or newer is enough.
 *
 *   node build.mjs                 writes the pages into this folder (what GitHub Pages serves)
 *   node build.mjs --out <dir>     writes the pages into another folder
 *   node build.mjs --file-links    links to "folder/index.html" instead of "folder/",
 *                                  for opening the pages straight from disk
 *
 * Every link the build writes is relative, so the site works at a domain root,
 * under a sub-path (a fork's project page) and from disk.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as c from './content/site.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const outDir = args.includes('--out') ? resolve(args[args.indexOf('--out') + 1]) : here;
const fileLinks = args.includes('--file-links');

/* ------------------------------------------------------------------ helpers */

/** Escape bare ampersands; content may carry a little inline HTML on purpose. */
const t = (s = '') => String(s).replace(/&(?![a-zA-Z]+;|#\d+;)/g, '&amp;');
/** Escape for an attribute value. */
const a = (s = '') => t(s).replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** Strip tags, for meta descriptions and labels. */
const plain = (s = '') => String(s).replace(/<[^>]+>/g, '');
const isExternal = (href) => /^(https?:|mailto:)/.test(href);

/** A link to a folder page of this site, from a page that sits `root` away from the top. */
function local(root, path) {
  const [p, hash = ''] = path.split('#');
  const h = hash ? `#${hash}` : '';
  if (p === '' || p.endsWith('/')) {
    if (fileLinks) return `${root}${p}index.html${h}`;
    return `${root}${p}${h}` || './';
  }
  return `${root}${p}${h}`;
}

function link(root, { href, label, lang, local: isLocal }, cls = '') {
  const ext = isExternal(href) && !isLocal;
  const url = ext ? href : local(root, href);
  const attrs = [
    `href="${a(url)}"`,
    cls ? `class="${cls}"` : '',
    lang ? `lang="${lang}"` : '',
    ext && !href.startsWith('mailto:') ? 'target="_blank" rel="noopener"' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return `<a ${attrs}>${t(label)}</a>`;
}

/* -------------------------------------------------------------------- icons */
/* Drawn for this site from plain strokes on a 24 by 24 grid. */

const ICONS = {
  landmark: '<path d="M3 9.5 12 4l9 5.5M4 20h16M3 9.5h18M6 10v7M10 10v7M14 10v7M18 10v7"/>',
  sparkles:
    '<path d="M11 4.5 12.7 9.8 18 11.5l-5.3 1.7L11 18.5l-1.7-5.3L4 11.5l5.3-1.7zM18.5 3.5v4M16.5 5.5h4M18.5 16.5v3.5M16.75 18.25h3.5"/>',
  network:
    '<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="18.5" r="2.2"/><circle cx="19" cy="18.5" r="2.2"/><path d="M12 7.2v4.3M12 11.5l-5.4 5.3M12 11.5l5.4 5.3"/>',
  waves:
    '<path d="M3 7.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 12.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 17.5c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  shield: '<path d="M12 3l7 3v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6z"/><path d="M9 12l2.2 2.2L15 10.5"/>',
  users:
    '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.2" cy="9" r="2.5"/><path d="M16.8 14.3c2.4.4 4.2 2.6 4.2 5.2"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5l-4.8-4.8"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  briefcase:
    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4" rx=".6"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
  book: '<path d="M12 6.5c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v13"/>',
  server:
    '<rect x="4" y="4" width="16" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="16" height="6.5" rx="1.6"/><path d="M8 7.25h.01M8 16.75h.01M12 7.25h4M12 16.75h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7.5l8.5 6 8.5-6"/>',
  filecheck:
    '<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9 14.5l2 2 4-4"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18h2"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>',
  dashboard: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7.5 16v-3M12 16V8.5M16.5 16v-5"/>',
  signal:
    '<circle cx="12" cy="10" r="1.6"/><path d="M12 11.6V21M8.3 13.7a5.2 5.2 0 0 1 0-7.4M15.7 6.3a5.2 5.2 0 0 1 0 7.4M5.5 16.5a9.2 9.2 0 0 1 0-13M18.5 3.5a9.2 9.2 0 0 1 0 13"/>',
  slides: '<rect x="3" y="4" width="18" height="12" rx="1.6"/><path d="M12 16v4M8 20h8M7.5 12.5l3-3 2.5 2 3.5-3.5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/>',
  linkedin:
    '<rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8 10.5V17M8 7.3v.1M12 17v-3.8a2.2 2.2 0 0 1 4.4 0V17M12 10.5V17"/>',
  x: '<path d="M5 4l14 16M19 4L5 20"/>',
  branch:
    '<circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="7.5" r="2.2"/><path d="M6 7.2v9.6M18 9.7a6.3 6.3 0 0 1-6.3 6.3H8.2"/>',
  coffee:
    '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3v2.5M12 3v2.5"/>',
  arrowUpRight: '<path d="M7 17L17 7M9 7h8v8"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
  moon: '<path d="M20 14.5A8.2 8.2 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  graduation:
    '<path d="M2.5 9.5 12 5l9.5 4.5L12 14zM6.5 11.8V16c1.5 1.6 3.4 2.4 5.5 2.4s4-.8 5.5-2.4v-4.2M21.5 9.5v5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/>',
  award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.4 7 21l5-2.6 5 2.6-1.6-7.6"/>',
  chat: '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-4.5 4v-4H6a2 2 0 0 1-2-2z"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20.5c0-3.9 3.1-7 7-7s7 3.1 7 7"/>',
  news: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h5v3.5H7zM15 9h2M15 12.5h2M7 15.8h10"/>',
  printer: '<path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/>',
  layers: '<path d="M12 3.5l9 5-9 5-9-5zM3 13.5l9 5 9-5"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16l4-5 3 3 5-7"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  quote: '<path d="M5 17c2 0 3.5-1.5 3.5-4V7.5H4V12h3M14 17c2 0 3.5-1.5 3.5-4V7.5H13V12h3"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
};

function icon(name, size = 20) {
  const body = ICONS[name];
  if (!body) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="i" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

/* ------------------------------------------------------------- illustrations */

const COVERS = {
  dashboard: 'dashboard',
  alert: 'bell',
  river: 'waves',
  portal: 'globe',
  mail: 'mail',
  cabinet: 'filecheck',
  nodes: 'network',
  phone: 'phone',
  article: 'book',
  signal: 'signal',
  spark: 'sparkles',
  slides: 'slides',
  target: 'target',
};

/** A small abstract cover: soft blobs, thin arcs and one line drawing. */
function cover(art, n) {
  const name = COVERS[art];
  if (!name) throw new Error(`Unknown cover: ${art}`);
  // Vary the composition a little from card to card, the same way on every build.
  const k = (n * 37) % 100;
  const bx = 40 + (k % 5) * 14;
  const by = 20 + (k % 3) * 22;
  const ax = 250 - (k % 4) * 18;
  const ay = 96 - (k % 3) * 20;
  return `<div class="cover" aria-hidden="true"><svg viewBox="0 0 320 132" preserveAspectRatio="xMidYMid slice" focusable="false">
<rect class="cv-bg" width="320" height="132"/>
<circle class="cv-blob" cx="${bx}" cy="${by}" r="58"/>
<circle class="cv-blob cv-blob-2" cx="${ax + 20}" cy="${ay + 30}" r="70"/>
<circle class="cv-arc" cx="${ax}" cy="${ay}" r="62"/>
<circle class="cv-arc" cx="${ax}" cy="${ay}" r="84" stroke-dasharray="150 400"/>
<circle class="cv-arc" cx="${bx - 10}" cy="${by + 70}" r="44" stroke-dasharray="90 300"/>
<circle class="cv-disc" cx="160" cy="66" r="34"/>
<g class="cv-icon" transform="translate(139 45) scale(1.75)" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>
</svg></div>`;
}

/* ------------------------------------------------------------------- pieces */

const p = c.person;

function secHead(ic, label, id) {
  return `<h3 class="sec-head"${id ? ` id="${id}"` : ''}><span class="ic">${icon(ic, 20)}</span><span class="sec-label">${t(label)}</span><span class="rule" aria-hidden="true"></span></h3>`;
}

function backdrop() {
  return `<div class="backdrop" aria-hidden="true">
<span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
<svg class="arcs" viewBox="0 0 1440 1200" preserveAspectRatio="xMidYMin slice" focusable="false">
<circle cx="1180" cy="170" r="260"/><circle cx="1180" cy="170" r="330" stroke-dasharray="520 1600"/>
<circle cx="150" cy="520" r="210" stroke-dasharray="420 900"/><circle cx="150" cy="520" r="150"/>
<circle cx="1260" cy="980" r="190" stroke-dasharray="300 900"/>
</svg></div>`;
}

function socials(cls = 'socials') {
  const items = [
    ['linkedin', 'LinkedIn', p.links.linkedin],
    ['x', 'X', p.links.x],
    ['branch', 'GitHub', p.links.github],
    ['mail', 'Email', `mailto:${p.email}`],
  ];
  return `<ul class="${cls}">${items
    .map(
      ([ic, label, href]) =>
        `<li><a href="${a(href)}" ${href.startsWith('mailto:') ? '' : 'target="_blank" rel="me noopener"'} aria-label="${label}" title="${label}">${icon(ic, 19)}</a></li>`
    )
    .join('')}</ul>`;
}

function themeToggle() {
  return `<button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch between light and dark" title="Light or dark"><span class="t-sun">${icon('sun', 18)}</span><span class="t-moon">${icon('moon', 18)}</span></button>`;
}

function head({ root, title, description, path, type = 'website', search }) {
  const url = `${c.site.origin}/${path}`;
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: `${p.given} ${p.family}`,
    url: `${c.site.origin}/`,
    image: `${c.site.origin}/avatar.jpg`,
    jobTitle: 'Civil servant',
    worksFor: { '@type': 'GovernmentOrganization', name: 'Ministry of Finance, Government of Nepal' },
    address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
    knowsAbout: p.focus,
    sameAs: [p.links.linkedin, p.links.x, p.links.github],
  };
  return `<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<title>${t(title)}</title>
<meta name="claude:search" content="${a(search)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${a(description)}">
<meta name="author" content="${p.given} ${p.family}">
<meta name="theme-color" content="#F4F7FC">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${a(title)}">
<meta property="og:description" content="${a(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${c.site.origin}/avatar.jpg">
<meta name="twitter:card" content="summary">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${root}assets/fonts/source-serif-4-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}assets/css/site.css">
<script>(function(){var d=document.documentElement;d.className='js';try{var s=localStorage.getItem('nb-theme');if(s==='dark'||s==='light')d.setAttribute('data-theme',s)}catch(e){}})();</script>
<script type="application/ld+json">${JSON.stringify(person)}</script>
</head>`;
}

function footer(root) {
  const year = new Date().getFullYear();
  return `<footer class="site-foot">
<div class="foot-in">
<div class="foot-id"><span class="foot-name">${p.given} <b>${p.family}</b></span><span class="foot-domain">${c.site.domain}</span></div>
<ul class="foot-links">
<li>GovTech Nepal</li>
<li><a href="${p.links.gati}" target="_blank" rel="noopener">Gati</a></li>
<li><a href="${c.site.repo}" target="_blank" rel="noopener">Source on GitHub</a></li>
</ul>
<p class="foot-meta"><span class="foot-clock">${icon('clock', 15)} Kathmandu <span data-ktm-clock>NPT, UTC+5:45</span></span><span>Updated ${c.site.updated}</span><span>© ${year} ${p.given} ${p.family}. Code under the MIT licence.</span></p>
</div>
</footer>
<script src="${root}assets/js/site.js" defer></script>`;
}

/* --------------------------------------------------------------- home: head */

function identity() {
  return `<header class="identity" id="top">
<div class="id-top"><span class="kicker">${icon('pin', 15)} Kathmandu · Nepal</span>${themeToggle()}</div>
<div class="avatar-wrap">
<svg class="avatar-arcs" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><circle cx="100" cy="100" r="96" stroke-dasharray="210 400"/><circle cx="100" cy="100" r="88" stroke-dasharray="120 440" transform="rotate(150 100 100)"/></svg>
<picture><source srcset="portrait/niraj-480.webp" type="image/webp"><img class="avatar" src="portrait/niraj-480.png" width="480" height="523" alt="Portrait of ${p.given} ${p.family}"></picture>
</div>
<h1 class="name">${p.given} <b>${p.family}</b></h1>
<p class="role"><span class="role-tag">${t(p.posting)}</span><span class="role-org">${t(p.ministry)}</span></p>
<p class="focus">${p.focus.map((f) => `<span>${t(f)}</span>`).join('')}</p>
${socials()}
</header>`;
}

const TABS = [
  ['about', 'about'],
  ['resume', 'resume'],
  ['work', 'work'],
  ['contact', 'contact'],
];

function tabs(root, current) {
  const away = root !== '';
  return `<div class="tabs-sentinel" aria-hidden="true"></div>
<nav class="tabs" aria-label="Sections">
<div class="tabs-in">
<a class="mini-id" href="${away ? local(root, '') : '#top'}" aria-label="${p.given} ${p.family}, back to top" tabindex="-1"><img src="${root}portrait/niraj-480.webp" alt="" width="36" height="36"><span>${p.given} <b>${p.family}</b></span></a>
<div class="tablist"${away ? '' : ' role="tablist"'}>
${TABS.map(
  ([id, label]) =>
    `<a class="tab${id === current ? ' is-active' : ''}" href="${away ? local(root, `#${id}`) : `#${id}`}"${away ? '' : ` role="tab" id="tab-${id}" aria-controls="${id}" aria-selected="${id === current}" data-tab="${id}"`}>${label}</a>`
).join('\n')}
</div>
${away ? themeToggle() : ''}
</div>
</nav>`;
}

/* -------------------------------------------------------------- home: about */

function aboutPanel(root) {
  const facts = [
    ['pin', 'Based in', p.location],
    ['landmark', 'Posting', `${p.posting}, ${p.ministry}`],
    ['briefcase', 'In public service', 'Since September 2013'],
    ['graduation', 'Education', 'M.E., HUST, China (2023)'],
    ['chat', 'Languages', c.languages.map((l) => l.name).join(', ')],
  ];
  return `<section class="panel is-active" id="about" role="tabpanel" aria-labelledby="tab-about" tabindex="-1">
<div class="hello-row">
<div class="hello">
<p class="kicker">About me</p>
<h2 class="hello-title">${t(c.hello.lead)} <span class="rot-wrap"><span class="rot" aria-hidden="true" data-roles="${a(JSON.stringify(c.hello.roles))}">${t(c.hello.roles[0])}</span><span class="sr-only">${t(c.hello.roles.map((r) => r.replace(/\.$/, '')).join(', '))}.</span></span></h2>
<p class="hello-text">${t(c.hello.text)}</p>
<p class="hello-cta"><a class="btn btn-primary" href="#contact" data-goto="contact">Get in touch ${icon('arrowRight', 17)}</a><a class="btn" href="#work" data-goto="work">See my work</a></p>
</div>
<aside class="card card-dark now-card" aria-label="Kathmandu time">
<p class="motto">“${t(p.motto)}”</p>
<div class="now-clock"><span class="now-time" data-ktm-time>Kathmandu</span><span class="now-zone">Kathmandu · NPT, UTC+5:45</span></div>
<div class="meter" data-meter="year"><div class="meter-top"><span>Year</span><span data-meter-value></span></div><div class="meter-track"><span class="meter-fill" data-meter-fill></span></div></div>
<div class="meter" data-meter="day"><div class="meter-top"><span>Today</span><span data-meter-value></span></div><div class="meter-track"><span class="meter-fill" data-meter-fill></span></div></div>
</aside>
</div>

${secHead('user', 'Who I am')}
<div class="bio-row">
<div class="card bio">${c.aboutParagraphs.map((x) => `<p>${t(x)}</p>`).join('')}</div>
<dl class="card facts">${facts
    .map(([ic, k, v]) => `<div class="fact"><span class="ic ic-soft">${icon(ic, 18)}</span><div><dt>${t(k)}</dt><dd>${t(v)}</dd></div></div>`)
    .join('')}</dl>
</div>

${secHead('layers', 'What I work on')}
<div class="grid grid-4 services">${c.focusAreas
    .map(
      (f) => `<article class="card service">
<span class="ic ic-lg">${icon(f.icon, 26)}</span>
<h4>${t(f.title)}</h4>
<p>${t(f.text)}</p>
${f.href ? `<a class="more" href="${local(root, f.href)}">${t(f.linkLabel)} ${icon('arrowRight', 15)}</a>` : ''}
</article>`
    )
    .join('')}</div>

<aside class="rule-block">
<div class="rule-ic">${icon('award', 30)}</div>
<div class="rule-body">
<p class="kicker">${t(c.recognition.kicker)}</p>
<h3>${t(c.recognition.headline)}</h3>
<p>${t(c.recognition.text)}</p>
<blockquote>“${t(c.recognition.quote)}”</blockquote>
<a class="btn btn-light" href="${a(c.recognition.href)}" target="_blank" rel="noopener">${t(c.recognition.linkLabel)} ${icon('arrowUpRight', 16)}</a>
</div>
</aside>

${secHead('compass', 'Principles for AI in government')}
<ol class="process">${c.principles
    .map((x, i) => `<li><span class="ic ic-ring">${icon(x.icon, 24)}</span><span class="step-n">0${i + 1}</span><span class="step-label">${t(x.label)}</span></li>`)
    .join('')}</ol>
<p class="process-note">From my essay <a href="${local(root, 'superintelligence/')}">${t(c.essay.title)}</a>. ${t(c.essay.note)}</p>

${secHead('chart', 'In numbers')}
<div class="grid grid-4 stats">${c.stats
    .map(
      (s) => `<div class="card stat"><span class="stat-n"><span data-count="${s.value}">${s.value}</span>${s.suffix ? `<span class="stat-suffix">${s.suffix}</span>` : ''}</span><span class="stat-l">${t(s.label)}</span></div>`
    )
    .join('')}</div>

${secHead('news', 'Featured in')}
<ul class="outlets">${c.featuredIn.map((o) => `<li>${t(o)}</li>`).join('')}</ul>
<p class="outlets-more"><a class="more" href="#media" data-goto="media">All coverage ${icon('arrowRight', 15)}</a></p>
</section>`;
}

/* ------------------------------------------------------------- home: resume */

function timeline(items, kind) {
  return `<ol class="timeline">${items
    .map(
      (e) => `<li class="tl-item${e.current ? ' is-current' : ''}">
<span class="tl-year">${e.year}</span>
<article class="card tl-card">
<p class="tl-when">${t(e.when)}${e.current ? '<span class="pill pill-live">Current</span>' : ''}${e.badge ? `<span class="pill">${t(e.badge)}</span>` : ''}</p>
<h4>${t(kind === 'edu' ? e.title : e.org)}</h4>
${kind === 'edu' ? `<p class="tl-org">${t(e.org)}</p>` : e.role ? `<p class="tl-org">${t(e.role)}</p>` : ''}
${e.points.length ? `<ul class="dots">${e.points.map((x) => `<li>${t(x)}</li>`).join('')}</ul>` : ''}
</article>
</li>`
    )
    .join('')}</ol>`;
}

function resumePanel(root) {
  return `<section class="panel" id="resume" role="tabpanel" aria-labelledby="tab-resume" tabindex="-1">
<div class="panel-head">
<div>
<p class="kicker">Resume</p>
<h2 class="panel-title">Thirteen years in <b>public</b> service</h2>
<p class="panel-lede">${t(c.experienceIntro.title)}, ${t(c.experienceIntro.when)}. Now: ${t(c.experienceIntro.now)}.</p>
</div>
<p class="panel-actions"><a class="btn btn-primary" href="${p.links.linkedin}" target="_blank" rel="noopener">${icon('linkedin', 17)} LinkedIn</a><button class="btn" type="button" data-print hidden>${icon('printer', 17)} Print</button></p>
</div>

${secHead('briefcase', 'Experience', 'experience')}
${timeline(c.experience, 'work')}

${secHead('graduation', 'Education', 'education')}
${timeline(c.education, 'edu')}

<div class="split">
<div>
${secHead('chat', 'Languages', 'languages')}
<ul class="card langs">${c.languages
    .map(
      (l) => `<li><span class="lang-name">${t(l.name)}</span><span class="lang-note">${t(l.note)}</span><span class="lang-bar" role="img" aria-label="${a(l.note)}">${[1, 2, 3, 4].map((n) => `<i${n <= l.level ? ' class="on"' : ''}></i>`).join('')}</span></li>`
    )
    .join('')}</ul>
</div>
<div>
${secHead('award', 'Training and fellowships', 'training')}
<ul class="chips">${c.training.map((x) => `<li><span>${t(x.name)}</span><small>${t(x.when)}</small></li>`).join('')}</ul>
</div>
</div>

${secHead('mic', 'Speaking and engagements', 'speaking')}
<ul class="rows" data-limit="6" data-more-label="Show all ${c.speaking.length} engagements">${c.speaking
    .map(
      (s) => `<li class="card row">
<span class="pill">${t(s.badge)}</span>
<div class="row-main"><h4>${t(s.title)}</h4><p class="row-meta">${t(s.meta)}</p>${s.text ? `<p>${t(s.text)}</p>` : ''}${
        s.links ? `<p class="row-links">${s.links.map((l) => link(root, l, 'more')).join('')}</p>` : ''
      }</div>
</li>`
    )
    .join('')}</ul>

${secHead('users', 'Community', 'community')}
<div class="grid grid-3">${c.community
    .map(
      (x) => `<article class="card community">
<h4>${x.href ? `<a href="${a(x.href)}" target="_blank" rel="noopener">${t(x.name)} ${icon('arrowUpRight', 15)}</a>` : t(x.name)}</h4>
<p class="row-meta">${t(x.role)}</p>
${x.text ? `<p>${t(x.text)}</p>` : ''}
</article>`
    )
    .join('')}</div>
</section>`;
}

/* --------------------------------------------------------------- home: work */

function workPanel(root) {
  return `<section class="panel" id="work" role="tabpanel" aria-labelledby="tab-work" tabindex="-1">
<div class="panel-head">
<div>
<p class="kicker">Work</p>
<h2 class="panel-title">Selected <b>work</b> and writing</h2>
<p class="panel-lede">Government systems are listed as contributions, not ownership. Personal civic projects are not government websites.</p>
</div>
</div>
<div class="filters" role="group" aria-label="Filter work">${c.workFilters
    .map((f, i) => `<button type="button" class="filter${i === 0 ? ' is-on' : ''}" data-filter="${f.id}" aria-pressed="${i === 0}">${t(f.label)}</button>`)
    .join('')}</div>
<div class="grid grid-3 work-grid">${c.work
    .map(
      (w, i) => `<article class="card work${w.official ? ' card-dark' : ''}" data-kind="${w.kind}">
${cover(w.art, i + 1)}
<div class="work-body">
<p class="work-tag">${t(w.tag)}</p>
<h4>${t(w.title)}</h4>
<p>${t(w.text)}</p>
${w.links ? `<p class="row-links">${w.links.map((l) => link(root, l, 'more')).join('')}</p>` : ''}
</div>
</article>`
    )
    .join('')}</div>

${secHead('news', 'Awards and media', 'media')}
${c.media
  .map(
    (g) => `<h4 class="group-title">${t(g.group)}</h4>
<ul class="media" data-limit="6" data-more-label="Show all ${g.items.length}">${g.items
      .map(
        (m) => `<li><a class="card media-item" href="${a(m.href)}" target="_blank" rel="noopener">
<span class="media-outlet">${t(m.outlet)}</span>
<span class="media-headline"${m.lang ? ` lang="${m.lang}"` : ''}>${t(m.headline)}</span>
<span class="media-when">${t(m.when)}</span>
<span class="media-go">${icon('arrowUpRight', 16)}</span>
</a></li>`
      )
      .join('')}</ul>`
  )
  .join('\n')}
</section>`;
}

/* ------------------------------------------------------------ home: contact */

function contactPanel() {
  const cards = [
    ['linkedin', 'LinkedIn', 'linkedin.com/in/nirajbhusal', p.links.linkedin],
    ['x', 'X', '@nirajbhusal', p.links.x],
    ['branch', 'GitHub', 'github.com/nirajbhusal', p.links.github],
  ];
  const portals = [
    ['landmark', 'Ministry of Finance (MoF) Rasuwa Flood Update Portal', 'Official portal', p.links.mofPortal],
    ['bell', 'Gati (गति)', 'Personal civic project, not a government website', p.links.gati],
    ['waves', 'Rasuwa Flood Update Portal', 'Personal civic project, not a government website', p.links.bulletin],
    ['branch', 'This website', 'Open source on GitHub', c.site.repo],
  ];
  return `<section class="panel" id="contact" role="tabpanel" aria-labelledby="tab-contact" tabindex="-1">
<div class="panel-head">
<div>
<p class="kicker">Contact</p>
<h2 class="panel-title">Get in <b>touch</b></h2>
<p class="panel-lede">For talks, training, GovTech and AI governance conversations, and civic technology work.</p>
</div>
</div>
<div class="contact-row">
<article class="card card-dark write">
<span class="ic ic-lg">${icon('mail', 26)}</span>
<h3>Write to me</h3>
<p>Email is the best way to reach me. I read everything, and reply when I can.</p>
<a class="btn btn-primary" href="mailto:${p.email}">${icon('mail', 17)} Email me</a>
</article>
<ul class="contact-list">${cards
    .map(
      ([ic, name, handle, href]) => `<li><a class="card contact-item" href="${a(href)}" target="_blank" rel="me noopener"><span class="ic">${icon(ic, 20)}</span><span class="contact-text"><b>${name}</b><small>${t(handle)}</small></span><span class="media-go">${icon('arrowUpRight', 16)}</span></a></li>`
    )
    .join('')}</ul>
</div>

${secHead('globe', 'Portals and projects')}
<ul class="grid grid-2 portal-list">${portals
    .map(
      ([ic, name, note, href]) => `<li><a class="card contact-item" href="${a(href)}" target="_blank" rel="noopener"><span class="ic ic-soft">${icon(ic, 20)}</span><span class="contact-text"><b>${t(name)}</b><small>${t(note)}</small></span><span class="media-go">${icon('arrowUpRight', 16)}</span></a></li>`
    )
    .join('')}</ul>

${secHead('coffee', 'Support')}
<article class="card coffee">
<span class="ic ic-soft ic-lg">${icon('coffee', 26)}</span>
<div>
<h4>${t(c.coffee.title)}</h4>
<p>${t(c.coffee.text)}</p>
<p class="coffee-relief">${t(c.coffee.relief)} ${c.coffee.reliefLinks.map((l) => `<a href="${a(l.href)}" target="_blank" rel="noopener">${t(l.label)}</a>`).join(' · ')}</p>
</div>
<a class="btn" href="${p.links.coffee}" target="_blank" rel="noopener">${icon('coffee', 17)} Buy me a coffee</a>
</article>
</section>`;
}

/* -------------------------------------------------------------------- pages */

function homePage() {
  const root = '';
  return `${head({
    root,
    title: c.site.title,
    description: c.site.description,
    path: '',
    type: 'profile',
    search:
      'Personal website of Niraj Bhusal, a civil servant in the Office of the Hon. Finance Minister, Ministry of Finance, Nepal. A vCard-style page with four tabs: about, resume, work and contact. It covers his GovTech, AI governance and digital public infrastructure work, civic projects such as Gati and the Rasuwa flood bulletin, writing, talks and media coverage.',
  })}
<body>
<a class="skip" href="#main">Skip to content</a>
${backdrop()}
<div class="shell">
${identity()}
${tabs(root, 'about')}
<main id="main">
${aboutPanel(root)}
${resumePanel(root)}
${workPanel(root)}
${contactPanel()}
</main>
</div>
${footer(root)}
</body>
</html>
`;
}

function essayPage() {
  const root = '../';
  const e = c.essay;
  const words = e.title.split(' ');
  const last = words.pop();
  return `${head({
    root,
    title: `${e.title} · ${p.given} ${p.family}`,
    description: e.description,
    path: `${e.slug}/`,
    type: 'article',
    search: `${e.description} It covers why advanced AI matters for Nepal, what governments should do now, and five principles: human oversight, safety first, inclusion, transparency and global cooperation.`,
  })}
<body class="subpage">
<a class="skip" href="#main">Skip to content</a>
${backdrop()}
<div class="shell">
${tabs(root, null)}
<main id="main" class="essay">
<p class="kicker">${icon('sparkles', 15)} Essay · AI governance</p>
<h1 class="essay-title">${t(words.join(' '))} <b>${t(last)}</b></h1>
<p class="essay-note">${icon('user', 16)} ${t(e.note)}</p>
<div class="card essay-intro">${e.intro.map((x) => `<p>${t(x)}</p>`).join('')}</div>
${e.sections
  .map(
    (s, n) => `${secHead(n === 0 ? 'pin' : 'landmark', s.heading)}
<div class="grid grid-2">${s.points
      .map((x) => `<article class="card service"><span class="ic ic-lg">${icon(x.icon, 26)}</span><h4>${t(x.title)}</h4><p>${t(x.text)}</p></article>`)
      .join('')}</div>`
  )
  .join('\n')}
<aside class="rule-block rule-principles">
<div class="rule-body">
<p class="kicker">Principles</p>
<h3>Five principles for AI in government</h3>
<ol class="process process-light">${c.principles
    .map((x, i) => `<li><span class="ic ic-ring">${icon(x.icon, 24)}</span><span class="step-n">0${i + 1}</span><span class="step-label">${t(x.label)}</span></li>`)
    .join('')}</ol>
</div>
</aside>
<p class="essay-end"><a class="btn btn-primary" href="${local(root, '#contact')}">Talk to me about this ${icon('arrowRight', 17)}</a><a class="btn" href="${local(root, '#work')}">More work and writing</a></p>
</main>
</div>
${footer(root)}
</body>
</html>
`;
}

function notFoundPage() {
  // GitHub Pages serves this file for any missing address, at any depth, so its links are absolute.
  const o = c.site.origin;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Page not found · ${p.given} ${p.family}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<link rel="icon" href="${o}/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${o}/assets/css/site.css">
</head>
<body class="subpage">
${backdrop()}
<div class="shell">
<main class="lost">
<p class="kicker">Error 404</p>
<h1 class="essay-title">This page has <b>moved</b></h1>
<p>The site was rebuilt in ${c.site.updated}. Everything now lives on one page.</p>
<p><a class="btn btn-primary" href="${o}/">Go to the home page ${icon('arrowRight', 17)}</a></p>
</main>
</div>
</body>
</html>
`;
}

function redirectPage({ to }) {
  const root = '../';
  const target = local(root, to);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${p.given} ${p.family}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${c.site.origin}/${to}">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${JSON.stringify(target)});</script>
</head>
<body>
<p>This page has moved. <a href="${target}">Continue to the new site</a>.</p>
</body>
</html>
`;
}

/* -------------------------------------------------------------------- write */

const pages = [
  ['index.html', homePage()],
  [`${c.essay.slug}/index.html`, essayPage()],
  ['404.html', notFoundPage()],
  ...c.redirects.map((r) => [`${r.from}/index.html`, redirectPage(r)]),
  [
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>${c.site.origin}/</loc></url>\n<url><loc>${c.site.origin}/${c.essay.slug}/</loc></url>\n</urlset>\n`,
  ],
  ['robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${c.site.origin}/sitemap.xml\n`],
];

for (const [file, html] of pages) {
  // House rule: no em dashes anywhere on the site.
  const emDash = String.fromCharCode(0x2014);
  if (html.includes(emDash)) {
    const at = html.indexOf(emDash);
    throw new Error(`Em dash found in ${file}: "${html.slice(Math.max(0, at - 60), at + 20)}"`);
  }
  const dest = join(outDir, file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
}
console.log(`Built ${pages.length} files into ${outDir}`);
