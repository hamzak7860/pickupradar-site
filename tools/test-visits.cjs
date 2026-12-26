'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const src = require('node:fs').readFileSync(require.resolve('../site.js'),'utf8');
const start = src.indexOf('(function countVisits()');
const script = src.slice(start,src.indexOf('  })();',start)+7);
function source(search, referrer='') {
  let sent;
  vm.runInNewContext(script,{
    URL, URLSearchParams, location:{hostname:'pickupradar.com',pathname:'/',search},
    window:{localStorage:{getItem:()=>null},setTimeout:f=>f()},
    document:{referrer,visibilityState:'visible',readyState:'complete',documentElement:{lang:'en'},
      addEventListener(){},querySelector:()=>null},
    navigator:{sendBeacon:(_,body)=>{sent=JSON.parse(body);return true;}}
  });
  return sent.r;
}
test('visit attribution excludes addresses before sending the beacon',()=>{
  assert.equal(source('?utm_source=Instagram'),'Instagram');
  assert.equal(source('', 'https://news.example.org/a'),'news.example.org');
  assert.equal(source('', 'http://192.0.2.8/a'),'Other');
  assert.equal(source('?utm_source=driver%40example.com'),'Other');
  assert.equal(source('?utm_source=192.0.2.9'),'Other');
});