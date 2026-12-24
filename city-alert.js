/* PickupRadar website city alerts: "Notify me when live" and "Request your city" (Phase B).
 * One file, served unchanged on pickupradar.com, pickupradar.co.uk and (for testing only)
 * admin-test.pickupradar.net. Source: pickupradar-admin/supabase/city-launch-emails/i18n/city-alert.js
 *
 * - Which database it talks to depends ONLY on the site it is served from (no link or page can
 *   change it): the two public websites -> live project; admin-test -> test project.
 * - No email verification. The driver gets a confirmation email (with a cancel link) and one
 *   launch email. Spam protection: Cloudflare Turnstile (Managed, checked on the server), a hidden
 *   field, a minimum time on the form, and server-side limits.
 * - All 65 PickupRadar languages, right-to-left included. Text comes from /alert-i18n/<lang>.json
 *   (the apps' own city-alert translations plus two website lines). English is the fallback.
 *
 * Usage: PRCityAlert.open({ mode: "notify" | "request", city, country: "GB" | "US" | null,
 *                           region, lang, trigger })
 */
(function () {
  "use strict";

  var LIVE = "jvsseskherxmtcuumldq";
  // Turnstile site keys are public by design. Separate widgets for live and test.
  var LIVE_SITE_KEY = "0x4AAAAAAGkYcW0S63WVENXq";
  var SITES = {
    "pickupradar.com": { project: LIVE, siteKey: LIVE_SITE_KEY, country: "US" },
    "www.pickupradar.com": { project: LIVE, siteKey: LIVE_SITE_KEY, country: "US" },
    "pickupradar.co.uk": { project: LIVE, siteKey: LIVE_SITE_KEY, country: "GB" },
    "www.pickupradar.co.uk": { project: LIVE, siteKey: LIVE_SITE_KEY, country: "GB" },
  };
  var SITE = SITES[window.location.hostname] || null;

  var LANGS = ["ak","am","ar","bg","bn","ceb","cs","cy","da","de","el","en","es","fa","fi","fr","ga","gu","ha","hi","ht","hu","id","ig","it","ja","ko","ku","lg","ln","lt","ml","ms","nb","ne","nl","om","pa","pl","prs","ps","pt","ro","ru","rw","si","sm","sn","so","sq","sv","sw","ta","te","th","ti","tl","tr","uk","ur","vi","wo","yo","zh-Hans","zh-Hant"];
  // Same codes as public.city_launch_alert_region_ok and the apps (lib/cityLaunchAlerts.ts).
  var US_STATES = [["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"]];
  var MIN_MS = 2600;
  // Fingerprint of the translation files, filled in by make_cancel_pages.py, so a browser never
  // keeps using an old copy after the text changes.
  var I18N_V = "cb5b4bb71a";
  var dictCache = {};

  function resolveLang(raw) {
    raw = String(raw || "").trim();
    if (LANGS.indexOf(raw) >= 0) return raw;
    var lower = raw.toLowerCase();
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].toLowerCase() === lower) return LANGS[i];
    var base = lower.split(/[-_]/)[0];
    if (base === "zh") return (lower.indexOf("hant") >= 0 || /-(tw|hk|mo)$/.test(lower)) ? "zh-Hant" : "zh-Hans";
    return LANGS.indexOf(base) >= 0 ? base : "en";
  }

  // fetch() has no time limit of its own: without one, a stalled connection leaves the button dead.
  // The limit covers reading the answer too.
  function fetchJson(url, init, limitMs) {
    var stop = new AbortController();
    var timer = setTimeout(function () { stop.abort(); }, limitMs);
    init.signal = stop.signal;
    return fetch(url, init)
      .then(function (r) { return r.json().then(function (body) { return { ok: r.ok, body: body }; }); })
      .finally(function () { clearTimeout(timer); });
  }

  function loadDict(lang) {
    if (dictCache[lang]) return Promise.resolve(dictCache[lang]);
    return fetchJson("/alert-i18n/" + encodeURIComponent(lang) + ".json?v=" + I18N_V, { credentials: "same-origin" }, 10000)
      .then(function (r) { if (!r.ok) throw new Error("i18n"); return r.body; })
      .then(function (d) { dictCache[lang] = d; return d; });
  }

  function dictFor(lang) {
    return loadDict(lang).then(function (d) {
      if (lang === "en") return { lang: "en", d: d };
      return loadDict("en").then(function (en) {
        var merged = {};
        for (var k in en) merged[k] = typeof d[k] === "string" && d[k] ? d[k] : en[k];
        merged.rtl = !!d.rtl;
        return { lang: lang, d: merged };
      }, function () { return { lang: lang, d: d }; });
    }, function () {
      return lang === "en" ? Promise.reject(new Error("i18n")) : dictFor("en");
    });
  }

  var CSS = [
    ".prca-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(3,8,13,.72);display:flex;align-items:flex-end;justify-content:center;padding:0}",
    "@media(min-width:600px){.prca-ov{align-items:center;padding:24px}}",
    ".prca-box{width:100%;max-width:440px;max-height:92vh;overflow:auto;background:#0E1822;color:#F5F7FA;border:1px solid #182837;border-radius:18px 18px 0 0;padding:22px 20px 24px;font-family:inherit;box-shadow:0 10px 40px rgba(0,0,0,.5)}",
    "@media(min-width:600px){.prca-box{border-radius:18px}}",
    ".prca-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:14px}",
    ".prca-title{margin:0;font-size:20px;line-height:26px;font-weight:700}",
    ".prca-x{flex:none;background:transparent;border:0;color:#89A0B8;font-size:26px;line-height:22px;cursor:pointer;padding:2px 4px}",
    ".prca-label{display:block;font-size:14px;font-weight:600;margin:12px 0 6px;color:#F5F7FA}",
    ".prca-input,.prca-select{width:100%;box-sizing:border-box;min-height:46px;border-radius:10px;border:1px solid #5E7488;background:#071018;color:#F5F7FA;padding:10px 12px;font:inherit;font-size:16px}",
    ".prca-input::placeholder{color:#89A0B8;opacity:1}",
    ".prca-input:focus,.prca-select:focus{outline:2px solid #13DB85;outline-offset:1px}",
    ".prca-choices{display:flex;gap:8px}",
    ".prca-choice{flex:1;min-height:44px;border-radius:10px;border:1px solid #2A3E52;background:#071018;color:#F5F7FA;font:inherit;font-weight:600;cursor:pointer}",
    ".prca-choice[aria-pressed=true]{border-color:#13DB85;background:rgba(19,219,133,.12)}",
    ".prca-err{color:#FF8A8A;font-size:14px;margin:6px 0 0}",
    ".prca-note{color:#89A0B8;font-size:13px;line-height:19px;margin:14px 0 0}",
    ".prca-ts{margin-top:12px;min-height:0}",
    ".prca-go{width:100%;min-height:48px;margin-top:16px;border:0;border-radius:10px;background:#13DB85;color:#071018;font:inherit;font-size:16px;font-weight:700;cursor:pointer}",
    ".prca-go[disabled]{opacity:.6;cursor:default}",
    ".prca-hp{position:absolute!important;left:-10000px!important;width:1px;height:1px;overflow:hidden}",
    ".prca-body{font-size:16px;line-height:24px;margin:0 0 8px}",
    ".prca-note.prca-spam{margin-top:4px}",
    "[dir=rtl] .prca-input,[dir=rtl] .prca-select{text-align:right}"
  ].join("");

  function injectCss() {
    if (document.getElementById("prca-css")) return;
    var s = document.createElement("style");
    s.id = "prca-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  var turnstileLoading = null;
  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (turnstileLoading) return turnstileLoading;
    turnstileLoading = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.onload = function () { window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile")); };
      s.onerror = function () { turnstileLoading = null; reject(new Error("turnstile")); };
      document.head.appendChild(s);
    });
    return turnstileLoading;
  }

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }

  // Put a city name into a translated sentence as plain text, isolated for right-to-left languages.
  function fillCity(node, template, city) {
    node.textContent = "";
    var parts = String(template).split("{city}");
    for (var i = 0; i < parts.length; i++) {
      if (i > 0) node.appendChild(el("bdi", null, city));
      node.appendChild(document.createTextNode(parts[i]));
    }
    return node;
  }

  var open = null;

  function close() {
    if (!open) return;
    var o = open;
    open = null;
    try { if (o.widget != null && window.turnstile) window.turnstile.remove(o.widget); } catch (e) {}
    document.removeEventListener("keydown", o.onKey, true);
    o.overlay.parentNode && o.overlay.parentNode.removeChild(o.overlay);
    document.documentElement.style.overflow = o.prevOverflow;
    if (o.trigger && o.trigger.focus) { try { o.trigger.focus(); } catch (e) {} }
  }

  function build(opts, lang, S) {
    injectCss();
    var mode = opts.mode === "request" ? "request" : "notify";
    var rtl = !!S.rtl;
    var city = mode === "notify" ? String(opts.city || "") : "";
    var country = opts.country === "GB" || opts.country === "US" ? opts.country : (mode === "request" ? SITE.country : null);
    var region = opts.region || "";
    var started = Date.now();
    var token = "";
    // Pressing before the invisible security check has finished waits for it (up to 10 s)
    // instead of showing an error straight away. The server checks are unchanged.
    var TOKEN_WAIT_MS = 10000;
    var tokenFailed = false;
    var tokenWaiters = [];
    function tokenSettled(ready) {
      var w = tokenWaiters;
      tokenWaiters = [];
      for (var k = 0; k < w.length; k++) w[k](ready);
    }
    function waitForToken(cb) {
      if (token) { cb(true); return; }
      if (tokenFailed) { cb(false); return; }
      var done = false;
      var timer = setTimeout(function () { finish(false); }, TOKEN_WAIT_MS);
      function finish(ready) { if (done) return; done = true; clearTimeout(timer); cb(ready); }
      tokenWaiters.push(finish);
    }

    var overlay = el("div", { "class": "prca-ov", role: "dialog", "aria-modal": "true", lang: lang, dir: rtl ? "rtl" : "ltr" });
    var box = el("div", { "class": "prca-box" });
    overlay.appendChild(box);
    var head = el("div", { "class": "prca-head" });
    var title = el("h2", { "class": "prca-title", id: "prca-title" });
    overlay.setAttribute("aria-labelledby", "prca-title");
    if (mode === "notify") fillCity(title, S["form.notifyTitle"], city); else title.textContent = S["form.requestTitle"];
    var x = el("button", { type: "button", "class": "prca-x", "aria-label": S["form.close"] }, "×");
    head.appendChild(title); head.appendChild(x); box.appendChild(head);

    var form = el("form", { novalidate: "" });
    box.appendChild(form);
    var errCountry = el("p", { "class": "prca-err", hidden: "" });
    var errCity = el("p", { "class": "prca-err", hidden: "" });
    var errRegion = el("p", { "class": "prca-err", hidden: "" });
    var errEmail = el("p", { "class": "prca-err", hidden: "" });
    var errForm = el("p", { "class": "prca-err", role: "alert", hidden: "" });
    var cityInput = null, stateWrap = null, stateSelect = null;

    function show(p, msg) { if (msg) { p.textContent = msg; p.hidden = false; } else { p.textContent = ""; p.hidden = true; } }

    if (mode === "request") {
      form.appendChild(el("span", { "class": "prca-label" }, S["form.countryLabel"]));
      var choices = el("div", { "class": "prca-choices", role: "group", "aria-label": S["form.countryLabel"] });
      var bGB = el("button", { type: "button", "class": "prca-choice", "aria-pressed": String(country === "GB") }, S["form.countryUk"]);
      var bUS = el("button", { type: "button", "class": "prca-choice", "aria-pressed": String(country === "US") }, S["form.countryUs"]);
      choices.appendChild(bGB); choices.appendChild(bUS); form.appendChild(choices); form.appendChild(errCountry);
      var setCountry = function (c) {
        country = c;
        bGB.setAttribute("aria-pressed", String(c === "GB"));
        bUS.setAttribute("aria-pressed", String(c === "US"));
        stateWrap.hidden = c !== "US";
        show(errCountry, null);
      };
      bGB.addEventListener("click", function () { setCountry("GB"); });
      bUS.addEventListener("click", function () { setCountry("US"); });

      form.appendChild(el("label", { "class": "prca-label", "for": "prca-city" }, S["form.cityLabel"]));
      cityInput = el("input", { id: "prca-city", "class": "prca-input", type: "text", maxlength: "60", autocomplete: "address-level2", placeholder: S["form.cityPlaceholder"] });
      form.appendChild(cityInput); form.appendChild(errCity);

      stateWrap = el("div");
      stateWrap.appendChild(el("label", { "class": "prca-label", "for": "prca-state" }, S["form.stateLabel"]));
      stateSelect = el("select", { id: "prca-state", "class": "prca-select" });
      stateSelect.appendChild(el("option", { value: "" }, S["form.statePlaceholder"]));
      for (var i = 0; i < US_STATES.length; i++) stateSelect.appendChild(el("option", { value: US_STATES[i][0] }, US_STATES[i][1]));
      stateWrap.appendChild(stateSelect); stateWrap.appendChild(errRegion);
      stateWrap.hidden = country !== "US";
      form.appendChild(stateWrap);
    }

    form.appendChild(el("label", { "class": "prca-label", "for": "prca-email" }, S["form.emailLabel"]));
    var emailInput = el("input", { id: "prca-email", "class": "prca-input", type: "email", inputmode: "email", maxlength: "254", autocomplete: "email", placeholder: S["form.emailPlaceholder"], dir: "ltr" });
    form.appendChild(emailInput); form.appendChild(errEmail);

    // Hidden field: people never see or fill it; simple bots do.
    var hpWrap = el("div", { "class": "prca-hp", "aria-hidden": "true" });
    var hp = el("input", { type: "text", name: "website", tabindex: "-1", autocomplete: "off" });
    hpWrap.appendChild(hp); form.appendChild(hpWrap);

    form.appendChild(el("p", { "class": "prca-note" }, S["web.privacy"]));
    var ts = el("div", { "class": "prca-ts" });
    form.appendChild(ts);
    form.appendChild(errForm);
    var go = el("button", { type: "submit", "class": "prca-go" }, S["form.notifyMe"]);
    form.appendChild(go);

    var state = { overlay: overlay, trigger: opts.trigger || document.activeElement, widget: null, prevOverflow: document.documentElement.style.overflow };
    state.onKey = function (e) { if (e.key === "Escape") { e.preventDefault(); close(); } };
    open = state;
    document.addEventListener("keydown", state.onKey, true);
    x.addEventListener("click", close);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    document.documentElement.style.overflow = "hidden";
    document.body.appendChild(overlay);
    (cityInput || emailInput).focus();

    if (SITE.siteKey) {
      loadTurnstile().then(function (t) {
        if (open !== state) return;
        state.widget = t.render(ts, {
          sitekey: SITE.siteKey,
          appearance: "interaction-only",
          language: lang === "zh-Hans" ? "zh-cn" : lang === "zh-Hant" ? "zh-tw" : "auto",
          callback: function (v) { token = v; tokenSettled(true); },
          "expired-callback": function () { token = ""; },
          "error-callback": function () { token = ""; }
        });
      }, function () { tokenFailed = true; tokenSettled(false); /* shown as a security-check message on submit */ });
    }

    function success(placeName) {
      box.textContent = "";
      var h = el("div", { "class": "prca-head" });
      var t2 = el("h2", { "class": "prca-title", id: "prca-title" }, S["form.successTitle"]);
      var x2 = el("button", { type: "button", "class": "prca-x", "aria-label": S["form.close"] }, "×");
      x2.addEventListener("click", close);
      h.appendChild(t2); h.appendChild(x2); box.appendChild(h);
      box.appendChild(fillCity(el("p", { "class": "prca-body" }), S["form.successBody"], placeName));
      // Same words as the app's sign-in code screen (radar.otp.checkSpam), in the driver's language.
      box.appendChild(el("p", { "class": "prca-note prca-spam" }, S["form.checkSpam"]));
      var done = el("button", { type: "button", "class": "prca-go" }, S["form.done"]);
      done.addEventListener("click", close);
      box.appendChild(done);
      done.focus();
    }

    var busy = false;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (busy) return; // one submission at a time
      show(errForm, null);
      var email = emailInput.value.trim();
      var placeName = mode === "notify" ? city : (cityInput.value || "").replace(/\s+/g, " ").trim();
      var regionValue = mode === "notify" ? region : (country === "US" ? stateSelect.value : "");
      var ok = true;
      if (mode === "request") {
        if (!country) { show(errCountry, S["form.errCountry"]); ok = false; }
        if (placeName.length < 2) { show(errCity, S["form.errInvalidCity"]); ok = false; } else show(errCity, null);
        if (country === "US" && !regionValue) { show(errRegion, S["form.errInvalidRegion"]); ok = false; } else show(errRegion, null);
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { show(errEmail, S["form.errInvalidEmail"]); ok = false; } else show(errEmail, null);
      if (!ok) return;
      busy = true;
      go.disabled = true;
      if (SITE.siteKey && !token) {
        // Pressed before the security check finished: show "Verifying…", then send once it's done,
        // or show the usual security-check message if it hasn't finished after about 10 seconds.
        go.textContent = S["form.verifying"];
        go.setAttribute("aria-busy", "true");
        waitForToken(function (ready) {
          if (open !== state) return;
          go.textContent = S["form.notifyMe"];
          go.removeAttribute("aria-busy");
          if (ready) { send(); return; }
          show(errForm, S["web.captcha"]);
          busy = false;
          go.disabled = false;
        });
        return;
      }
      send();

      function send() {
        // A person needs a moment to fill the form; wait out the rest instead of failing them.
        var wait = Math.max(0, MIN_MS - (Date.now() - started));
        setTimeout(function () {
          fetchJson("https://" + SITE.project + ".supabase.co/functions/v1/city-alert-signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "omit",
            referrerPolicy: "no-referrer",
            body: JSON.stringify({
              email: email, country: country, region: regionValue || null, city: placeName,
              source: mode === "request" ? "request_city" : "coming_soon", language: lang,
              consent: true, website: hp.value, elapsedMs: Date.now() - started, turnstile: token
            })
          }, 30000).then(function (r) { return r.body; })
            // No answer, or not in time. Nothing is sent again by itself; pressing the button again is
            // safe, the same email and city are only saved once.
            .catch(function () { return { code: "error" }; })
            .then(function (res) {
              if (open !== state) return;
              if (res && res.ok && res.code === "saved") { success(placeName); return; }
              var code = res && res.code;
              if (code === "invalid_email") show(errEmail, S["form.errInvalidEmail"]);
              else if (code === "invalid_city") show(mode === "request" ? errCity : errForm, S["form.errInvalidCity"]);
              else if (code === "invalid_region") show(mode === "request" ? errRegion : errForm, S["form.errInvalidRegion"]);
              else if (code === "invalid_country") show(mode === "request" ? errCountry : errForm, S["form.errCountry"]);
              else if (code === "city_live") fillCity(errForm, S["form.errCityLive"], placeName).hidden = false;
              else if (code === "rate_limited") show(errForm, S["form.errRateLimited"]);
              else if (code === "captcha_failed") show(errForm, S["web.captcha"]);
              else show(errForm, S["form.errGeneric"]);
              token = "";
              try { if (state.widget != null && window.turnstile) window.turnstile.reset(state.widget); } catch (err) {}
              busy = false;
              go.disabled = false;
            });
        }, wait);
      }
    });
  }

  window.PRCityAlert = {
    available: !!SITE,
    open: function (opts) {
      opts = opts || {};
      if (!SITE) return false; // not one of our sites: never open, never call anything
      if (open) close();
      var lang = resolveLang(opts.lang || document.documentElement.lang || navigator.language);
      dictFor(lang).then(function (r) { build(opts, r.lang, r.d); }, function () { /* no text available */ });
      return true;
    },
    close: close
  };
})();
