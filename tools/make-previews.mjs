#!/usr/bin/env node
// Link previews and search for Giggaboo. Run it from the project folder after adding or renaming a game:
//
//   node tools/make-previews.mjs              (needs google-chrome or chromium to draw the pictures)
//   node tools/make-previews.mjs --no-images  (only the page tags, sitemap and 404 page)
//
// It reads the game list (index.html): each card's picture, colour, name, words and section. From those it
// writes, for the game list, the leaderboard page and every game:
// - a search title and description, and the link-preview tags that WhatsApp, LinkedIn, X and Slack read;
// - a 1200 x 630 preview picture in previews/ (the card art, the name and a short line about the game);
// - the game's card art in previews/art/, shown beside each game in README.md's tables, and the README's section links;
// - game facts for search engines (schema.org VideoGame);
// and also sitemap.xml, robots.txt and the 404 page. Everything it writes in a page sits between two
// comments, so running it again replaces its own lines and nothing else.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const SITE = 'https://iamgnu.github.io/giggaboo/'; // change this (and run again) if Giggaboo moves to its own domain
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const START = '<!-- Search and link previews: written by tools/make-previews.mjs -->';
const END = '<!-- end of search and link previews -->';
const W = 1200, H = 630;

// A short line about each game, for search results and the preview picture. Games not listed get a plain one.
const HOOKS = {
  'neon-isle': 'Cozy Open-World Island Game',
  'neon-sand': 'Glowing Falling-Sand Toy',
  'neon-doodle': 'Glowing Neon Drawing Toy',
  'neon-pop': 'Endless Bubble Wrap to Pop',
  'neon-pets': 'A Cosy Virtual Pet to Look After',
  'neon-merge': 'Drop and Merge Puzzle',
  'neon-jigsaw': 'Relaxing Jigsaw Puzzles',
  'neon-match': 'Match-3 Gems with a Zen Mode',
  'neon-link': 'Connect the Dots Puzzle',
  'neon-mines': 'Minesweeper-Style Logic, No Guessing',
  'neon-sort': 'Ball Sort Colour Puzzle',
  'neon-pipes': 'Pipe Connect Puzzle',
  'neon-sudoku': 'Free Sudoku with No Timer',
  'neon-trace': 'One-Line Drawing Puzzle',
  'neon-arrows': 'Free-the-Arrows Puzzle',
  'neon-ludo': 'Ludo for the Whole Family',
  'neon-solitaire': 'Klondike Solitaire, Unlimited Undo',
  'neon-mahjong': 'Mahjong Solitaire, Always Solvable',
  'neon-memory': 'Memory Card Matching Game',
  'neon-slide': 'Slide and Merge Number Puzzle',
  'neon-blocks': 'Block Puzzle with No Rush',
  'neon-chess': 'Chess vs the Computer, Pick Its Rating',
  'neon-towers': 'Tower Defense',
  'neon-kingdoms': 'Castle Strategy',
  'neon-infinity': 'Endless Alien Shooter',
  'neon-temple': 'Light-Beam Puzzle Adventure',
  'neon-tales': 'Gentle Storybook Adventure',
  'neon-zombies': 'Kid-Friendly Zombie Shooter',
  'neon-blaster': 'First-Person Blaster Ride',
  'neon-run': 'Endless Runner with a Cruise Mode',
  'neon-hop': 'Bouncy Neon Platformer',
  'neon-bricks': 'Brick Breaker with Power-Ups',
  'neon-swarm': 'Twin-Stick Arena Shooter',
  'neon-breach': 'First-Person Robot Shooter',
  'neon-burst': 'Bubble Shooter with a Relax Mode',
  'neon-snake': 'Classic Snake with a Calm Mode',
  'neon-bowling': 'Ten-Pin Bowling for 1 to 4 Players',
  'neon-cricket': 'Arcade Cricket Under the Lights',
  'neon-hockey': 'Air Hockey vs the CPU or a Friend',
  'neon-golf': 'Mini Golf Under the Stars',
  'neon-bumpers': 'Bumper Cars for 1 to 4 Players',
  'neon-kick': '5-a-Side Football and Penalties',
  'neon-drive': 'Neon Road Racing',
};
// The README's line of section links, kept up to date between these two comments.
// It never says how many games there are: a number goes out of date with every new game.
const LINKS_START = '<!-- section links: written by tools/make-previews.mjs -->', LINKS_END = '<!-- end of section links -->';
const STUDIO = { '@type': 'Organization', name: 'AK Games' }; // Giggaboo is an AK Games collection
const GENRE = { adventure: 'Adventure', relax: 'Casual', puzzles: 'Puzzle', table: 'Board and card game', arcade: 'Arcade', sports: 'Sports' };
const SITE_ART = ['neon-isle', 'neon-blaster', 'neon-cricket', 'neon-pop', 'neon-solitaire', 'neon-golf'];
const LOGO = ['#8ff3ff', '#ffa6e6', '#ffe08a', '#8dffbf', '#d4b6ff', '#ffbe8f', '#9fd4ff', '#ffa3b8'];

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => { fs.writeFileSync(path.join(ROOT, f), s); console.log('  wrote ' + f); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const plain = s => unesc(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const host = SITE.replace(/^https?:\/\//, '').replace(/\/$/, '');

// The games, from the game list's cards
const list = read('index.html');
const colours = Object.fromEntries([...list.matchAll(/\.([a-z][a-z0-9-]*)\s*\{\s*--c:\s*(#[0-9a-fA-F]{3,8})/g)].map(m => [m[1], m[2]]));
const games = [];
for (const sec of list.matchAll(/<section data-cat="([a-z]+)">([\s\S]*?)<\/section>/g)) {
  for (const m of sec[2].matchAll(/<a class="card ([a-z0-9-]+)[^"]*" href="([a-z0-9-]+)\/index\.html"[^>]*>\s*(<svg[\s\S]*?<\/svg>)[\s\S]*?<h2>([\s\S]*?)<\/h2>\s*<p>([\s\S]*?)<\/p>/g)) {
    const [, cls, folder, svg, name, words] = m;
    if (!fs.existsSync(path.join(ROOT, folder, 'index.html'))) continue;
    games.push({ cat: sec[1], folder, svg, colour: colours[cls] || '#3be8ff', name: plain(name), words: plain(words), hook: HOOKS[folder] || 'Free Browser Game' });
  }
}
if (!games.length) { console.error('No game cards found in index.html'); process.exit(1); }
console.log(`${games.length} games found on the game list`);

function lastChanged(file) {
  try { return execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { cwd: ROOT, encoding: 'utf8' }).trim() || today(); } catch (e) { return today(); }
}
function today() { return new Date().toISOString().slice(0, 10); }

// The lines written into a page's <head>
function headBlock({ description, url, ogTitle, image, alt, data, noindex }) {
  const lines = [START,
    `<meta name="description" content="${esc(description)}">`];
  if (noindex) lines.push('<meta name="robots" content="noindex">');
  else lines.push(`<link rel="canonical" href="${esc(url)}">`);
  lines.push(
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Giggaboo">',
    `<meta property="og:title" content="${esc(ogTitle)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${esc(image)}">`,
    `<meta property="og:image:width" content="${W}">`,
    `<meta property="og:image:height" content="${H}">`,
    `<meta property="og:image:alt" content="${esc(alt)}">`,
    '<meta name="twitter:card" content="summary_large_image">');
  if (data) lines.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);
  lines.push(END);
  return lines.join('\n');
}
function putHead(file, title, block) {
  let s = read(file);
  s = s.replace(new RegExp('\\n?' + START.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\s\\S]*?' + END.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), '');
  s = s.replace(/\n<meta name="description" content="[^"]*">/, ''); // the old description now lives in the block
  if (!/<title>[^<]*<\/title>/.test(s)) throw new Error(file + ' has no <title>');
  s = s.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>\n${block}`);
  write(file, s);
}
function author(file) {
  const a = (read(file).match(/<meta name="author" content="([^"]*)">/) || [])[1] || 'Akash';
  return /^Akash\b/.test(a) ? { '@type': 'Person', name: 'Akash', url: 'https://connectakash.com/' } : { '@type': 'Person', name: a };
}

console.log('== Page tags');
for (const g of games) {
  const url = SITE + g.folder + '/', image = SITE + 'previews/' + g.folder + '.jpg';
  const description = `${g.words} Free, no ads, plays in your browser.`;
  putHead(g.folder + '/index.html', `${g.name}: ${g.hook} | Giggaboo`, headBlock({
    description, url, image, ogTitle: `${g.name}: ${g.hook}`, alt: `${g.name}: ${g.hook}. Free on Giggaboo.`,
    data: {
      '@context': 'https://schema.org', '@type': 'VideoGame', name: g.name, description: g.words, url, image,
      genre: GENRE[g.cat] || 'Casual', gamePlatform: 'Web browser', applicationCategory: 'Game', operatingSystem: 'Any',
      isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, inLanguage: 'en',
      author: author(g.folder + '/index.html'), publisher: STUDIO, isPartOf: { '@type': 'WebSite', name: 'Giggaboo', url: SITE, publisher: STUDIO },
    },
  }));
}
const siteWords = `Small games to unwind with, for kids and grown-ups: gentle adventures, calm puzzles, cards and board games, arcade and sports. Free, no ads, no download. Play with a controller, keyboard, mouse or touch, even offline.`;
putHead('index.html', 'Giggaboo: Free Relaxing Games for Kids and Grown-ups, No Ads', headBlock({
  description: siteWords, url: SITE, image: SITE + 'previews/giggaboo.jpg',
  ogTitle: 'Giggaboo: free games to unwind with', alt: 'Giggaboo: small games to unwind with. Free, no ads.',
  data: {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebSite', name: 'Giggaboo', url: SITE, description: siteWords, inLanguage: 'en', publisher: STUDIO },
      { '@type': 'ItemList', name: 'Giggaboo games',
        itemListElement: games.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.name, url: SITE + g.folder + '/' })) },
    ],
  },
}));
putHead('leaderboard.html', 'Giggaboo Leaderboard', headBlock({
  description: "Who's the Giggaboo champion? Each player's best in every game, kept on this device.",
  url: SITE + 'leaderboard.html', image: SITE + 'previews/giggaboo.jpg', noindex: true,
  ogTitle: 'The Giggaboo leaderboard', alt: 'Giggaboo: small games to unwind with. Free, no ads.',
}));

console.log('== Sitemap, robots.txt and the 404 page');
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  [[SITE, 'index.html'], ...games.map(g => [SITE + g.folder + '/', g.folder + '/index.html'])]
    .map(([u, f]) => `  <url><loc>${esc(u)}</loc><lastmod>${lastChanged(f)}</lastmod></url>`).join('\n') + '\n</urlset>\n');
// Search engines only read robots.txt at the top of a domain, so this one starts working once Giggaboo has its own.
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
write('404.html', notFoundPage());

// The README: a small picture of each game (its card art from the game list, on a dark tile) that opens it on the site
fs.mkdirSync(path.join(ROOT, 'previews', 'art'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'previews', 'art'))) if (/\.svg$/.test(f)) fs.rmSync(path.join(ROOT, 'previews', 'art', f));
for (const g of games) fs.writeFileSync(path.join(ROOT, 'previews', 'art', g.folder + '.svg'), cardArt(g));
console.log(`  wrote previews/art/ (${games.length} pictures)`);
readmePictures();

if (process.argv.includes('--no-images')) { console.log('Skipped the pictures (--no-images).'); process.exit(0); }

console.log('== Preview pictures');
const chrome = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].find(c => spawnSync('which', [c]).status === 0);
if (!chrome) { console.error('Drawing the pictures needs google-chrome or chromium. Run with --no-images to skip them.'); process.exit(1); }
fs.mkdirSync(path.join(ROOT, 'previews'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'previews'))) if (/\.(png|jpg)$/.test(f)) fs.rmSync(path.join(ROOT, 'previews', f)); // games that left the list lose their picture
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'giggaboo-previews-'));
function shoot(name, html) {
  const page = path.join(tmp, name + '.html'), out = path.join(ROOT, 'previews', name + '.jpg'); // JPEG: small enough for WhatsApp's preview limit
  fs.writeFileSync(page, html);
  const r = spawnSync(chrome, ['--headless=new', '--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=1', '--default-background-color=05070fff',
    `--user-data-dir=${path.join(tmp, 'profile')}`, `--window-size=${W},${H}`, '--virtual-time-budget=2000', `--screenshot=${out}`, 'file://' + page], { encoding: 'utf8' });
  if (r.status !== 0 || !fs.existsSync(out)) { console.error(`Could not draw ${name}: ${r.stderr}`); process.exit(1); }
  console.log(`  previews/${name}.jpg  ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
}
for (const g of games) shoot(g.folder, gamePicture(g));
shoot('giggaboo', sitePicture());
fs.rmSync(tmp, { recursive: true, force: true });
console.log('Done.');

// ---------------------------------------------------------------------------------------------------------
function cardArt(g) {
  return g.svg.replace(/^<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150" width="300" height="150">` +
    `<rect x="1.5" y="1.5" width="297" height="147" rx="16" fill="#0a0f26" stroke="${g.colour}" stroke-width="3"/>`) + '\n';
}
function readmePictures() {
  const byFolder = Object.fromEntries(games.map(g => [g.folder, g]));
  const lines = read('README.md').split('\n'), out = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const row = l.match(/^\|(?:\s*(?:<a [^|]*?<\/a>)?\s*\|)?\s*\[([^\]]+)\]\(([a-z0-9-]+)\/\)\s*\|\s*(.*?)\s*\|$/);
    if (row && byFolder[row[2]]) {
      out.push(`| <a href="${SITE}${row[2]}/"><img src="previews/art/${row[2]}.svg" width="150" alt="${esc(row[1])}"></a> | [${row[1]}](${row[2]}/) | ${row[3]} |`);
    } else if (l === '| Game | What it is |' && lines[i + 1] === '|---|---|') {
      out.push('| Play | Game | What it is |', '|---|---|---|'); i++;
    } else out.push(l);
  }
  // The line of section links near the top, one link to each section's table
  const anchor = h => '#' + h.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-');
  const end = out.indexOf('## Leaderboard');
  const secs = out.filter((l, i) => i < end && /^## [A-Z][a-z ]+: /.test(l)).map(h => `[${h.slice(3, h.indexOf(':'))}](${anchor(h.slice(3))})`);
  const links = `${LINKS_START}\n**Sections:** ${secs.join(' · ')}\n${LINKS_END}`;
  let text = out.join('\n');
  const quote = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(quote(LINKS_START) + '[\\s\\S]*?' + quote(LINKS_END));
  if (re.test(text)) text = text.replace(re, links);
  write('README.md', text);
}
function rgba(hex, a) {
  let h = hex.slice(1); if (h.length === 3) h = h.replace(/./g, c => c + c);
  return `rgba(${parseInt(h.slice(0, 2), 16)}, ${parseInt(h.slice(2, 4), 16)}, ${parseInt(h.slice(4, 6), 16)}, ${a})`;
}
function logo(size) {
  return `<div class="logo" style="font-size:${size}px">` + 'GIGGABOO'.split('').map((c, i) => `<span style="color:${LOGO[i]};text-shadow:0 0 ${size / 3}px ${rgba(LOGO[i], 0.6)}">${c}</span>`).join('') + '</div>';
}
function baseCss() {
  return `
  html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; }
  body { position: relative; box-sizing: border-box; font-family: system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, "Noto Sans", sans-serif; color: #e8f0ff; }
  .logo { font-weight: 900; letter-spacing: 0.1em; line-height: 1; white-space: nowrap; }
  .logo span { display: inline-block; }
  .pills { display: flex; flex-wrap: wrap; gap: 10px; }
  .pills span { padding: 7px 16px; border-radius: 999px; font-weight: 800; font-size: 20px; background: rgba(255, 255, 255, 0.07); border: 2px solid rgba(255, 255, 255, 0.2); }
  .host { position: absolute; right: 40px; bottom: 26px; font-size: 20px; font-weight: 700; color: #8390bd; letter-spacing: 0.02em; }
  .panel { border-radius: 26px; background: #0a0f26; display: grid; place-items: center; overflow: hidden; }
`;
}
function gamePicture(g) {
  const c = g.colour, neon = /^Neon\s+/i.test(g.name), big = neon ? g.name.replace(/^Neon\s+/i, '') : g.name;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${baseCss()}
  body { display: flex; align-items: center; gap: 52px; padding: 0 60px 20px;
    background: radial-gradient(ellipse at 28% 50%, ${rgba(c, 0.2)} 0%, transparent 55%), radial-gradient(ellipse at 50% 0%, #142050 0%, #05070f 78%); }
  .panel { flex: none; width: 540px; height: 300px; border: 3px solid ${c}; box-shadow: 0 0 50px -6px ${rgba(c, 0.8)}, inset 0 0 36px -14px ${c}; }
  .panel svg { width: 504px; height: 252px; }
  .text { flex: 1; min-width: 0; }
  .kicker { margin-top: 30px; font-size: 30px; font-weight: 900; letter-spacing: 0.3em; color: ${c}; opacity: 0.85; }
  h1 { margin: 2px 0 0; font-size: 92px; font-weight: 900; line-height: 1; white-space: nowrap; color: ${c}; text-shadow: 0 0 30px ${rgba(c, 0.55)}; }
  .hook { margin-top: 16px; font-size: 31px; font-weight: 700; line-height: 1.22; text-wrap: balance; }
  .pills { margin-top: 28px; }
</style></head><body>
  <div class="panel">${g.svg.replace(/\s*aria-hidden="true"/, '')}</div>
  <div class="text">
    ${logo(30)}
    ${neon ? '<div class="kicker">NEON</div>' : '<div class="kicker">&nbsp;</div>'}
    <h1>${esc(big)}</h1>
    <div class="hook">${esc(g.hook)}</div>
    <div class="pills"><span>Free</span><span>No ads</span><span>Plays in your browser</span></div>
  </div>
  <div class="host">${esc(host)}</div>
  <script>
    const h = document.querySelector('h1'); let s = 92;
    while (h.scrollWidth > h.clientWidth && s > 40) { s -= 2; h.style.fontSize = s + 'px'; }
  </script>
</body></html>`;
}
function sitePicture() {
  const arts = SITE_ART.map(f => games.find(g => g.folder === f)).filter(Boolean);
  return `<!doctype html><html><head><meta charset="utf-8"><style>${baseCss()}
  body { display: flex; align-items: center; gap: 40px; padding: 0 56px 18px;
    background: radial-gradient(ellipse at 25% 45%, rgba(59, 232, 255, 0.13) 0%, transparent 55%), radial-gradient(ellipse at 50% 0%, #142050 0%, #05070f 78%); }
  .text { flex: none; width: 540px; }
  .studio { margin-top: 12px; font-size: 20px; font-weight: 800; letter-spacing: 0.32em; text-transform: uppercase; color: #8390bd; }
  .studio b { color: #e8f0ff; font-weight: 900; }
  .tag { margin-top: 18px; font-size: 44px; font-weight: 900; line-height: 1.12; }
  .sub { margin-top: 10px; font-size: 28px; font-weight: 700; color: #ffa6e6; }
  .pills { margin-top: 30px; }
  .grid { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .panel { height: 126px; border: 2px solid var(--c); box-shadow: 0 0 26px -6px var(--c); border-radius: 18px; }
  .panel svg { width: 236px; height: 118px; }
</style></head><body>
  <div class="text">
    ${logo(84)}
    <div class="studio">by <b>AK Games</b></div>
    <div class="tag">Small games<br>to unwind with</div>
    <div class="sub">for kids and grown-ups</div>
    <div class="pills"><span>Free</span><span>No ads</span><span>No download</span><span>Works offline</span><span>Controller, keys, mouse or touch</span></div>
  </div>
  <div class="grid">${arts.map(g => `<div class="panel" style="--c:${g.colour}">${g.svg.replace(/\s*aria-hidden="true"/, '')}</div>`).join('')}</div>
  <div class="host">${esc(host)}</div>
</body></html>`;
}
function notFoundPage() {
  const picks = games.map(g => ({ f: g.folder, n: g.name }));
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found | Giggaboo</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#05070f">
<link rel="icon" type="image/png" href="${SITE}icons/icon-192.png">
<!-- Written by tools/make-previews.mjs. GitHub Pages shows this page for any address that doesn't exist. -->
<style>
  :root { --bg: #05070f; --text: #e8f0ff; --dim: #8390bd; --font: system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, sans-serif; }
  html, body { margin: 0; min-height: 100%; }
  body { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 32px 16px;
    box-sizing: border-box; text-align: center; color: var(--text); font-family: var(--font);
    background: radial-gradient(ellipse at 50% 20%, #101a3a 0%, var(--bg) 70%) fixed; }
  .logo { font-size: clamp(42px, 11vw, 76px); font-weight: 900; letter-spacing: 0.08em; line-height: 1; }
  .logo span { display: inline-block; }
  .studio { margin: -4px 0 0; color: var(--dim); font-size: 13px; font-weight: 800; letter-spacing: 0.32em; text-transform: uppercase; }
  .studio b { color: var(--text); font-weight: 900; }
  h1 { margin: 10px 0 0; font-size: clamp(22px, 5vw, 30px); }
  p { margin: 0; color: var(--dim); font-size: 16px; max-width: 34em; }
  .row { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 10px; }
  a.btn { display: inline-block; padding: 12px 24px; border-radius: 999px; font-weight: 800; font-size: 17px; text-decoration: none; }
  a.go { color: #05070f; background: #3be8ff; box-shadow: 0 0 24px -4px #3be8ff; }
  a.lucky { color: #ffb3ea; border: 2px solid #ff7ad9; background: rgba(255, 122, 217, 0.1); }
  a.btn:focus-visible, a.btn:hover { outline: 3px solid #fff; outline-offset: 3px; }
</style>
</head>
<body>
  ${logo(0).replace(' style="font-size:0px"', '').replace(/text-shadow:0 0 0px/g, 'text-shadow:0 0 22px')}
  <p class="studio">by <b>AK Games</b></p>
  <h1>This page wandered off.</h1>
  <p>The link may be old or mistyped. All the games are still here, free and with no ads.</p>
  <div class="row">
    <a class="btn go" id="home" href="${SITE}?utm_source=404">Play Giggaboo</a>
    <a class="btn lucky" id="lucky" href="${SITE}">Surprise me</a>
  </div>
<script>
'use strict';
var GAMES = ${JSON.stringify(picks)};
var pick = GAMES[Math.floor(Math.random() * GAMES.length)];
var lucky = document.getElementById('lucky');
lucky.href = '${SITE}' + pick.f + '/';
lucky.textContent = 'Surprise me: ' + pick.n;
document.getElementById('home').focus();
// A controller: any button goes to the games
(function poll() {
  try {
    var pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (var i = 0; i < pads.length; i++) {
      var p = pads[i];
      if (p && p.buttons) for (var b = 0; b < p.buttons.length; b++) if (p.buttons[b] && p.buttons[b].pressed) { location.href = '${SITE}?utm_source=404'; return; }
    }
  } catch (e) { /* no controllers here */ }
  requestAnimationFrame(poll);
})();
</script>
</body>
</html>
`;
}
