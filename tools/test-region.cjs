// Focused checks for the regional-website block in site.js (no browser, no network).
// Run: node test-region.cjs <path-to-site.js> <uk|intl>
const fs = require('fs'); const vm = require('vm');
const src = fs.readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n');
const SITE = process.argv[3];
const start = src.indexOf('  // Regional websites:'); const end = src.indexOf('  var savedLanguage = readSaved();');
if (start < 0 || end < 0) throw new Error('region block not found');
const block = src.slice(start, end);
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; console.log('PASS ' + name); } else { fail++; console.log('FAIL ' + name); } }
class El {
  constructor(tag) { this.tagName = tag.toUpperCase(); this.attrs = {}; this.children = []; this.listeners = {}; this.textContent = ''; this.parentNode = null; this.className = ''; }
  setAttribute(k, v) { this.attrs[k] = String(v); } getAttribute(k) { return this.attrs[k]; }
  appendChild(c) { c.parentNode = this; this.children.push(c); return c; }
  insertBefore(c, ref) { c.parentNode = this; const i = ref ? this.children.indexOf(ref) : -1; if (i < 0) this.children.push(c); else this.children.splice(i, 0, c); return c; }
  removeChild(c) { this.children = this.children.filter(x => x !== c); c.parentNode = null; }
  addEventListener(t, f) { this.listeners[t] = f; }
  click() { this.listeners.click && this.listeners.click({ currentTarget: this }); }
  querySelector(sel) { return null; }
  get text() { return this.textContent + this.children.map(c => c.text || '').join(''); }
}
function run(opts) {
  const store = Object.assign({}, opts.store || {});
  const body = new El('body'); const header = new El('header'); body.appendChild(header);
  const footer = new El('div'); const small = new El('p'); small.className = 'w-footer-small'; footer.appendChild(small);
  footer.querySelector = (s) => s === '.w-footer-small' ? small : null;
  const saved = []; const replaced = [];
  const ctx = {
    location: { hostname: SITE === 'uk' ? 'pickupradar.co.uk' : 'pickupradar.com', pathname: opts.path || '/', search: opts.search || '', hash: opts.hash || '' },
    localStorage: opts.storageBroken ? { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } } : { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    Intl: { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: opts.tz }) }) },
    URLSearchParams, encodeURIComponent,
    history: { state: null, replaceState: (s, t, u) => replaced.push(u) },
    document: {
      body, createElement: t => new El(t), createTextNode: t => ({ text: t, textContent: t }),
      querySelector: s => s === '[data-site-header]' ? header : s === '.w-footer .w-wrap' ? footer : null,
    },
    readSaved: () => store.pickupradar_language_v1 || null,
    known: c => ['en', 'es', 'de'].includes(c),
    save: c => { saved.push(c); store.pickupradar_language_v1 = c; },
  };
  vm.createContext(ctx);
  vm.runInContext(block, ctx);
  const banner = body.children.find(c => c.className === 'w-region') || null;
  const row = footer.children.find(c => c.className === 'w-footer-region') || null;
  return { ctx, store, banner, row, saved, replaced, body };
}
const other = SITE === 'uk' ? 'intl' : 'uk';
const homeTz = SITE === 'uk' ? 'Europe/London' : 'America/Chicago';
const awayTz = SITE === 'uk' ? 'America/Chicago' : 'Europe/London';
let r;
r = run({ tz: awayTz }); ok(!!r.banner, 'other-region time zone on homepage shows the suggestion');
ok(r.banner && r.banner.text.includes(SITE === 'uk' ? 'outside the UK' : 'in the UK'), 'suggestion text matches direction');
r = run({ tz: homeTz }); ok(!r.banner, 'own-region time zone shows nothing');
r = run({ tz: 'Asia/Tokyo' }); ok(SITE === 'uk' ? !!r.banner : !r.banner, 'other country: banner only on the UK site');
r = run({ tz: 'UTC' }); ok(!r.banner, 'UTC time zone shows nothing');
r = run({ tz: 'Etc/GMT' }); ok(!r.banner, 'Etc/ time zone shows nothing');
r = run({ tz: undefined }); ok(!r.banner, 'unknown time zone shows nothing');
r = run({ tz: 'Europe/Jersey' }); ok(SITE === 'uk' ? !r.banner : !!r.banner, 'Jersey counts as UK');
for (const p of ['/support.html', '/privacy.html', '/delete-account.html', '/404.html']) { r = run({ tz: awayTz, path: p }); ok(!r.banner, 'no suggestion on ' + p); }
for (const p of ['/index.html', '/app.html', '/early-access.html']) { r = run({ tz: awayTz, path: p }); ok(!!r.banner, 'suggestion allowed on ' + p); }
r = run({ tz: awayTz, store: { pickupradar_region_choice_v1: SITE } }); ok(!r.banner, 'remembered "stay" choice hides the suggestion');
r = run({ tz: awayTz, store: { pickupradar_region_choice_v1: other } }); ok(!r.banner, 'remembered "switched" choice hides the suggestion');
r = run({ tz: awayTz, storageBroken: true }); ok(!!r.banner, 'storage blocked: page still works and offers the suggestion');
r = run({ tz: awayTz });
const stay = r.banner.children[0].children[1].children[1]; stay.click();
ok(r.store.pickupradar_region_choice_v1 === SITE && !r.body.children.includes(r.banner), '"Stay here" removes the bar and remembers this site');
r = run({ tz: awayTz, path: '/app.html', search: '?utm_source=facebook&utm_campaign=chi1&fbclid=x&other=1', hash: '#top', store: { pickupradar_language_v1: 'es' } });
const url = r.ctx.regionUrl(other);
const host = other === 'uk' ? 'https://pickupradar.co.uk' : 'https://pickupradar.com';
ok(url.startsWith(host + '/app.html?region=' + other), 'switch keeps the same page on the other site: ' + url);
ok(url.includes('lang=es'), 'switch carries the chosen language');
ok(url.includes('utm_source=facebook') && url.includes('utm_campaign=chi1'), 'switch carries utm parameters');
ok(!url.includes('fbclid') && !url.includes('other='), 'switch drops other parameters');
ok(url.endsWith('#top'), 'switch keeps the page anchor');
r = run({ tz: awayTz, path: '/404.html' }); ok(r.ctx.regionUrl(other).startsWith(host + '/?region='), '404 switches to the other homepage');
r = run({ tz: homeTz }); ok(!r.ctx.regionUrl(other).includes('lang='), 'no language in the link when none was chosen');
const go = (r = run({ tz: awayTz })).banner.children[0].children[1].children[0]; go.click();
ok(r.store.pickupradar_region_choice_v1 === other, 'clicking switch remembers the choice on this site too');
r = run({ tz: awayTz, search: '?region=' + SITE + '&lang=es&utm_source=fb' });
ok(r.store.pickupradar_region_choice_v1 === SITE, 'arriving from the other site records the choice (no bounce-back suggestion)');
ok(!r.banner, 'arriving from the other site shows no suggestion');
ok(r.saved[0] === 'es', 'arriving with lang=es saves Spanish');
ok(r.replaced[0] === '/?utm_source=fb', 'address bar tidied, utm kept: ' + r.replaced[0]);
r = run({ tz: awayTz, search: '?region=' + other });
ok(!r.store.pickupradar_region_choice_v1, 'a region parameter for the wrong site is ignored');
r = run({ tz: awayTz, search: '?lang=xx' }); ok(r.saved.length === 0, 'unknown language parameter is ignored');
r = run({ tz: homeTz });
ok(!!r.row && r.row.children.some(c => c.tagName === 'STRONG' && c.getAttribute('aria-current')), 'footer region row marks the current site');
ok(r.row.children.some(c => c.tagName === 'A' && c.href.startsWith(host)), 'footer region row links to the other site');
console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
