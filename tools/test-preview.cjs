'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const src = require('node:fs').readFileSync(require.resolve('../preview.js'), 'utf8');
function section(start,end) {
  const i = src.indexOf(start);
  assert.ok(i >= 0 && src.indexOf(end,i) > i);
  return src.slice(i,src.indexOf(end,i));
}
test('a late page or error from an earlier city cannot replace the selected city', async () => {
  let cityLoadInFlight = false, cityLoadGeneration = 0, lastStatsRefreshAt, lastVenueRows, lastStatsRows, venueStats, loadError;
  const homeBody = {}, escapeHtml = x=>x, t = x=>x, sortVenueRows = x=>x, buildVenueStats = x=>x;
  const connectRealtime = ()=>{}, renderHomeList = ()=>{}, searchScreen = {classList:{contains:()=>true}};
  const VENUE_PAGE_TIMEOUT_MS = 45000, fetchStatsRows = async ()=>[];
  let old;
  const supabaseGet = path => path.includes('Chicago') ? old : Promise.resolve(['MK']);
  const load = eval(section('async function loadCityData(', 'function showScreen') + ';loadCityData');
  for (const fail of [false,true]) {
    let finish;
    old = new Promise((resolve,reject)=>{finish = fail ? reject : resolve;});
    const pending = load('Chicago');
    await load('Milton Keynes');
    finish(['Chicago']);
    await pending;
    assert.deepEqual(lastVenueRows,['MK']);
    assert.equal(cityLoadInFlight,false);
  }
});
test('scheduled refresh stops when the preview is hidden', async () => {
  let statsRefreshTimer, statsRefreshInFlight=false, statsRefreshQueued=false, cityLoadInFlight=false;
  let lastStatsRefreshAt, lastVenueRows=[], lastStatsRows, venueStats, calls=0;
  const activeCity='Chicago', cityLoadGeneration=1, isShowing=()=>false, rerenderAfterLiveUpdate=()=>{};
  const fetchStatsRows=async()=>{calls++;return [];}, buildVenueStats=()=>[];
  const run = eval(section('async function runStatsRefresh','function rerenderAfterLiveUpdate')+';runStatsRefresh');
  await run();
  assert.equal(calls,0);
});
