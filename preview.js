'use strict';

const PR_ICONS = {
  location:
    '<path fill="currentColor" d="M12 2.2A6.8 6.8 0 0 0 5.2 9c0 4.9 5.3 10.7 6.3 11.6a.8.8 0 0 0 1 0C13.5 19.7 18.8 13.9 18.8 9A6.8 6.8 0 0 0 12 2.2zm0 9.2a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8z"/>',
  chevron:
    '<path fill="currentColor" d="M6.7 8.8a1 1 0 0 1 1.4 0L12 12.7l3.9-3.9a1 1 0 1 1 1.4 1.4l-4.6 4.6a1 1 0 0 1-1.4 0L6.7 10.2a1 1 0 0 1 0-1.4z"/>',
  list: '<path fill="currentColor" d="M4 6.1h16v1.8H4zm0 5h16v1.8H4zm0 5h16v1.8H4z"/>',
  flash: '<path fill="currentColor" d="M13.1 2.1 5.2 13.1h5.2L8.9 21.9l8.6-12.4h-5.3l1-7.4z"/>',
  hourglass:
    '<path fill="currentColor" d="M7 3h10v2.1c0 1.5-.7 2.9-1.8 3.8L12 11.6 9.8 8.9C8.7 8 8 6.6 8 5.1V3h-.9zm.1 16.8h9.8V18c0-1.5-.7-2.9-1.8-3.8L12 12.4l-3.1 1.8c-1.1.9-1.8 2.3-1.8 3.8v1.8z"/>',
  bookmark: '<path fill="currentColor" d="M6.4 3.1h11.2a1 1 0 0 1 1 1V21l-6.6-3.7L5.4 21V4.1a1 1 0 0 1 1-1z"/>',
  search:
    '<circle cx="11" cy="11" r="6.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.6 15.6 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  stopwatch:
    '<path fill="currentColor" d="M9.1 2.2h5.8v1.7H9.1zm2 3.1a7.5 7.5 0 1 0 7.6 7.5A7.5 7.5 0 0 0 11.1 5.3zm-.8 3.3h1.7v4.2l3 1.8-.9 1.5-3.8-2.3z"/>',
  profile:
    '<path fill="currentColor" d="M12 2.3a9.7 9.7 0 1 0 0 19.4 9.7 9.7 0 0 0 0-19.4zm0 3.3a2.9 2.9 0 1 1 0 5.8 2.9 2.9 0 0 1 0-5.8zm0 13.6a7.3 7.3 0 0 1-5.6-2.6c.4-1.8 3.7-2.8 5.6-2.8s5.2 1 5.6 2.8A7.3 7.3 0 0 1 12 19.2z"/>',
  globe:
    '<circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.8 12h16.4M12 3.8c2.1 2.3 3.2 5.1 3.2 8.2s-1.1 5.9-3.2 8.2c-2.1-2.3-3.2-5.1-3.2-8.2s1.1-5.9 3.2-8.2z" fill="none" stroke="currentColor" stroke-width="1.7"/>',
  'restaurant-outline':
    '<path fill="currentColor" d="M8.2 2.3v7.1c0 1.1-.8 2-1.9 2.2V21H4.6v-9.4c-1.1-.2-1.9-1.1-1.9-2.2V2.3h1.6v6.1h1.2V2.3h1.5v6.1h1.2V2.3zm8.1 0c2.2 0 3.9 3.3 3.9 7.1s-1.7 7.1-3.9 7.1V21h-1.7V2.3h1.7z"/>',
  'basket-outline':
    '<path fill="currentColor" d="M7.1 8.1 5 4.4H3.2v1.6h1l2.3 8.1a2 2 0 0 0 1.9 1.4h8.7a2 2 0 0 0 1.9-1.4l1.6-6H7.1zm2.3 11.1a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2zm7.1 0a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2z"/>',
  arrow: '<path fill="currentColor" d="M11.1 5.2 5.4 11H21v2H5.4l5.7 5.8-1.4 1.4L2 12l7.7-8.2 1.4 1.4z"/>',
  'bookmark-outline':
    '<path fill="none" stroke="currentColor" stroke-width="1.7" d="M6.6 3.6h10.8a1 1 0 0 1 1 1V20l-6.4-3.5L5.6 20V4.6a1 1 0 0 1 1-1z"/>',
  share:
    '<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M8.2 12.2 15.6 8M8.2 12.2 15.6 16.4"/><circle cx="6.2" cy="12.2" r="2.1" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.6" cy="7.4" r="2.1" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.6" cy="17" r="2.1" fill="none" stroke="currentColor" stroke-width="1.7"/>',
  clock:
    '<circle cx="12" cy="13" r="7.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M12 13V9.2M12 13l2.8 1.8M9.2 3.2h5.6"/>',
  phone:
    '<rect x="8" y="2.6" width="8" height="18.8" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M11 18.2h2"/>',
  warning:
    '<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" d="M12 3.6 2.8 19.4h18.4L12 3.6z"/><path fill="currentColor" d="M11.1 9.2h1.8v5.2h-1.8zm0 6.4h1.8v1.8h-1.8z"/>',
  'chevron-up':
    '<path fill="currentColor" d="M6.7 15.2a1 1 0 0 1 0-1.4l4.6-4.6a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 1 1-1.4 1.4L12 11.3l-3.9 3.9a1 1 0 0 1-1.4 0z"/>',
  'close-circle':
    '<circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="m9 9 6 6M15 9l-6 6"/>',
  'arrow-up': '<path fill="currentColor" d="M11 20V7.4l-5.6 5.7L4 11.7 12 3.6l8 8.1-1.4 1.4L13 7.4V20z"/>',
  // App: Ionicons school-outline (practice report) and checkmark-circle (practice complete).
  school:
    '<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" d="M2.6 9.2 12 4.8l9.4 4.4L12 13.6z"/><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M6.4 11.2v4.5c1.5 1.4 3.4 2.2 5.6 2.2s4.1-.8 5.6-2.2v-4.5M21.4 9.2v5.2"/>',
  'checkmark-circle':
    '<circle cx="12" cy="12" r="10" fill="currentColor"/><path fill="none" stroke="#071018" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="m7.4 12.4 3.1 3.1 6.1-6.4"/>',
  cloud:
    '<path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="M7.2 17.2h9.2a3.6 3.6 0 0 0 .4-7.2 4.6 4.6 0 0 0-8.8-1.2A3.2 3.2 0 0 0 7.2 17.2zM5 19.4l14-12"/>',
};

function prIcon(name, size) {
  const body = PR_ICONS[name] || PR_ICONS['restaurant-outline'];
  return (
    '<svg class="pr-icon" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    body +
    '</svg>'
  );
}

const PREVIEW_MARKUP = `
    <div class="phone-shell">
      <div class="phone-screen">
        <div class="phone-status" aria-hidden="true"></div>
        <div data-screen="onboarding" class="screen hidden onboarding-screen" aria-label="PickupRadar tutorial" data-web-aria="aria.tutorial">
          <div class="onb-top">
            <button type="button" class="onb-lang" data-open-language aria-haspopup="dialog">${prIcon('globe', 16)}<span data-language-label>English</span></button>
            <button type="button" class="onb-skip" data-onb-skip data-i18n="onboarding.skip">Skip</button>
          </div>
          <div class="onb-body" data-onb-body>
            <div class="onb-frame" aria-hidden="true">
              <img data-onb-img="0" data-src="assets/onboarding-slide1.webp" alt="" width="960" height="720" decoding="async" />
              <img data-onb-img="1" data-src="assets/onboarding-slide2.webp" alt="" width="960" height="720" decoding="async" />
              <img data-onb-img="2" data-src="assets/onboarding-slide3.webp" alt="" width="960" height="720" decoding="async" />
            </div>
            <h2 class="onb-title" data-onb-title></h2>
            <p class="onb-text" data-onb-text></p>
          </div>
          <div class="onb-footer">
            <div class="onb-dots">
              <button type="button" class="onb-dot" data-onb-dot="0" aria-label="Slide 1 of 3" data-web-aria="aria.slide" data-web-number="1" data-web-total="3"></button>
              <button type="button" class="onb-dot" data-onb-dot="1" aria-label="Slide 2 of 3" data-web-aria="aria.slide" data-web-number="2" data-web-total="3"></button>
              <button type="button" class="onb-dot" data-onb-dot="2" aria-label="Slide 3 of 3" data-web-aria="aria.slide" data-web-number="3" data-web-total="3"></button>
            </div>
            <div class="onb-actions">
              <button type="button" class="onb-secondary hidden" data-onb-practice>${prIcon('school', 18)}<span data-i18n="onboarding.practice">Try a practice report</span></button>
              <button type="button" class="onb-primary" data-onb-next>Next</button>
            </div>
          </div>
        </div>
        <div data-screen="location-intro" class="screen hidden onboarding-screen">
          <div class="onb-top">
            <button type="button" class="onb-lang" data-open-language aria-haspopup="dialog">${prIcon('globe', 16)}<span data-language-label>English</span></button>
          </div>
          <div class="onb-body onb-body-center">
            <div class="onb-frame" aria-hidden="true">
              <img class="active" data-src="assets/onboarding-location.webp" alt="" width="960" height="720" decoding="async" />
            </div>
            <h2 class="onb-title" data-i18n="onboarding.location.title">See pickups near you</h2>
            <p class="onb-text" data-i18n="onboarding.location.body">Allow location to show nearby pickup points and distances. PickupRadar only uses your location while you use the app — no background tracking.</p>
          </div>
          <div class="onb-footer">
            <button type="button" class="onb-primary" data-location-intro-next data-i18n="onboarding.next">Next</button>
          </div>
        </div>
        <div data-screen="home" class="screen">
          <div class="app-scroll">
            <div class="app-header">
              <div class="city-pill-row">
                <button type="button" data-city-pill class="city-pill-btn" aria-label="Browse cities" data-i18n-aria="city.title">
                  ${prIcon('location', 13)}
                  <span data-city-name>Chicago</span>
                  ${prIcon('chevron', 12)}
                </button>
                <span class="city-pill-spacer"></span>
                <button type="button" class="help-btn" data-help-open aria-label="Help" data-i18n-aria="home.help">?</button>
                <button type="button" class="language-static language-btn" data-open-language aria-haspopup="dialog">
                  ${prIcon('globe', 14)}
                  <span data-language-label>English</span>
                </button>
              </div>
              <div class="title-row">
                <button type="button" class="title-brand" data-home-brand aria-label="PickupRadar">
                  <img class="title-brand-icon" src="assets/pickupradar-mark.webp" alt="" width="40" height="40" />
                  <span class="app-title">Pickup<span class="title-accent">Radar</span></span>
                </button>
                <button type="button" class="rp-pill" data-open-app>RP</button>
              </div>
              <div class="filter-row" role="tablist" aria-label="Filters" data-web-aria="aria.filters">
                <button type="button" class="filter-chip active" data-filter="All" role="tab" aria-selected="true"><span class="first-tab-icon" data-first-tab-icon>${prIcon('location', 16)}</span><span data-first-tab-label>Nearby</span></button>
                <button type="button" class="filter-chip" data-filter="Fast" role="tab" aria-selected="false">${prIcon('flash', 16)}<span data-i18n="home.tab.fast">Fast</span></button>
                <button type="button" class="filter-chip" data-filter="Slow" role="tab" aria-selected="false">${prIcon('hourglass', 16)}<span data-i18n="home.tab.slow">Slow</span></button>
                <button type="button" class="filter-chip" data-filter="Saved" role="tab" aria-selected="false">${prIcon('bookmark', 16)}<span data-i18n="home.tab.saved">Saved</span></button>
              </div>
              <div role="status"><button type="button" class="nearby-status-line hidden" data-location-line></button></div>
              <button type="button" class="use-location-btn hidden" data-use-location>${prIcon('location', 16)}<span data-use-location-label>Use my location to see nearby pickup points</span></button>
              <button type="button" class="search-row" data-open-search>
                ${prIcon('search', 17)}
                <span data-i18n="home.search">Search pickup points</span>
              </button>
            </div>
            <div data-home-body></div>
          </div>
          <div class="home-dock">
            <button type="button" class="dock-report" data-report-wait-btn>${prIcon('stopwatch', 24)}<span data-i18n="home.reportWait">Report wait</span></button>
            <button type="button" class="dock-profile" data-open-app>${prIcon('profile', 24)}<span data-i18n="radar.title">Profile</span></button>
          </div>
          <button type="button" class="scroll-top-btn home-top-btn hidden" data-home-top aria-label="Back to top" data-i18n-aria="common.backToTop">${prIcon('arrow-up', 20)}</button>
          <div class="help-overlay hidden" data-help-sheet>
            <div class="help-sheet" role="dialog" aria-modal="true" aria-labelledby="helpSheetTitle">
              <p id="helpSheetTitle" class="help-sheet-title" data-i18n="home.help">Help</p>
              <button type="button" class="help-sheet-row" data-how-it-works data-i18n="home.help.howItWorks">How it works</button>
              <a class="help-sheet-row" data-support href="support.html" data-i18n="home.help.support">Support</a>
              <button type="button" class="help-sheet-close" data-help-close data-i18n="common.close">Close</button>
            </div>
          </div>
          <div class="hold-overlay hidden" data-location-sheet>
            <div class="hold-sheet" role="dialog" aria-modal="true" aria-labelledby="locationSheetText">
              <div class="loc-where" data-location-where aria-hidden="true">
                <span class="loc-bar" dir="ltr"><span class="loc-spot" data-location-spot></span><span data-location-host></span></span>
                <span class="loc-down">${prIcon('chevron', 20)}</span>
                <span class="loc-switch">${prIcon('location', 20)}<i></i></span>
              </div>
              <p id="locationSheetText" class="loc-text" data-location-text></p>
              <button type="button" class="hold-row" data-location-retry>${prIcon('location', 22)}<span data-location-retry-label></span></button>
              <button type="button" class="hold-row" data-location-cities>${prIcon('list', 22)}<span data-i18n="city.title">Browse cities</span></button>
              <button type="button" class="hold-cancel" data-location-cancel data-i18n="common.cancel">Cancel</button>
            </div>
          </div>
          <div class="hold-overlay hidden" data-hold-sheet>
            <div class="hold-sheet" role="dialog" aria-modal="true" aria-labelledby="holdSheetTitle">
              <p id="holdSheetTitle" class="hold-title" dir="auto" data-hold-title></p>
              <p class="hold-area" dir="auto" data-hold-area></p>
              <button type="button" class="hold-row" data-hold-save>${prIcon('bookmark-outline', 22)}<span data-i18n="radar.name.save">Save</span></button>
              <button type="button" class="hold-row" data-hold-share>${prIcon('share', 22)}<span data-i18n="common.share">Share</span></button>
              <button type="button" class="hold-cancel" data-hold-cancel data-i18n="common.cancel">Cancel</button>
            </div>
          </div>
        </div>
        <div data-screen="language" class="screen hidden language-screen">
          <div class="language-header">
            <h2 class="language-title" id="languageTitle" data-i18n="language.title">Language</h2>
            <button type="button" class="language-close" data-language-close data-i18n="common.close">Close</button>
          </div>
          <div class="language-search-wrap">
            <input data-language-search class="language-search-input" type="search" dir="auto" placeholder="Search languages" data-i18n-placeholder="language.search" aria-labelledby="languageTitle" autocomplete="off" autocapitalize="off" spellcheck="false" data-lpignore="true" />
          </div>
          <div class="app-scroll language-list" data-language-list></div>
        </div>
        <div data-screen="city" class="screen hidden">
          <div class="city-picker-header">
            <button type="button" class="back-btn" data-city-close>${prIcon('arrow', 16)}<span data-i18n="common.back">Back</span></button>
            <h2 class="city-picker-title" id="cityPickerTitle" data-i18n="city.title">Browse cities</h2>
            <input data-city-search class="city-search-input" type="search" dir="auto" aria-labelledby="cityPickerTitle" placeholder="Search cities" data-i18n-placeholder="city.search" autocomplete="off" autocapitalize="off" spellcheck="false" data-lpignore="true" />
          </div>
          <div class="app-scroll" data-city-list></div>
          <button type="button" class="scroll-top-btn city-top-btn hidden" data-city-top aria-label="Back to top" data-i18n-aria="common.backToTop">${prIcon('arrow-up', 20)}</button>
        </div>
        <div data-screen="search" class="screen hidden">
          <div class="app-scroll report-search-scroll">
            <div class="report-top-bar">
              <button type="button" class="back-btn" data-search-back>${prIcon('arrow', 16)}<span data-i18n="common.back">Back</span></button>
            </div>
            <div class="report-step-copy">
              <h2 class="report-screen-title" data-i18n="report.title">Report wait</h2>
              <p class="report-screen-subtitle" data-i18n="report.choosePickup">Choose a pickup point.</p>
              <div class="report-search-box">
                <label class="report-search-label" id="reportSearchLabel" data-i18n="report.search.label">Search pickup points</label>
                <div class="report-search-input-wrap">
                  <input data-search-input class="report-search-input" type="search" dir="auto" aria-labelledby="reportSearchLabel" placeholder="Name, area or postcode" data-i18n-placeholder="report.search.placeholder" autocomplete="off" autocapitalize="off" spellcheck="false" data-lpignore="true" />
                  <button type="button" class="report-search-clear hidden" data-search-clear aria-label="Clear search" data-i18n-aria="report.search.clear">${prIcon('close-circle', 20)}</button>
                </div>
                <p class="report-search-hint hidden" data-search-empty data-i18n="report.search.noResults">No pickup points found</p>
              </div>
              <div data-missing-zero></div>
              <p class="report-list-label" data-search-heading>Suggested pickup points</p>
            </div>
            <div data-search-body></div>
            <div data-missing-results></div>
          </div>
        </div>
        <div data-screen="practice" class="screen hidden practice-screen" data-practice></div>
        <div data-screen="report-wait" class="screen hidden">
          <div class="report-top-bar">
            <button type="button" class="back-btn" data-report-back>${prIcon('arrow', 16)}<span data-i18n="common.back">Back</span></button>
          </div>
          <div class="app-scroll report-wait-scroll" data-report-body></div>
          <div class="report-footer" data-report-footer></div>
        </div>
      </div>
    </div>
    <div data-download-modal class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div class="modal" data-lang-box>
        <h2 id="modalTitle" lang="en" dir="ltr" data-web-text="getApp.title">Get the app</h2>
        <p data-modal-text lang="en" dir="ltr">Reporting waits and problems is only available in the PickupRadar mobile app.<br><br>The preview on this website is read-only.</p>
        <div class="store-row" data-store-row></div>
        <button type="button" data-modal-close class="modal-close" data-i18n="common.close">Close</button>
      </div>
    </div>
    <div data-info-modal class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="infoTitle">
      <div class="modal">
        <h2 id="infoTitle" data-i18n="how.kicker">How PickupRadar works</h2>
        <div class="support-modal-body info-sections">
          <h3 class="support-section-title" data-i18n="how.live.title">Live wait reports</h3>
          <p class="support-body" data-i18n="how.live.body">Drivers report pickup waits in real time. Recent reports help other drivers avoid wasted time. Live wait and venue-status reports require location verification near the pickup point, but you can browse without location.</p>
          <h3 class="support-section-title" data-i18n="how.fresh.title">Fresh data only</h3>
          <p class="support-body" data-i18n="how.fresh.body">Live wait times are based on recent reports. Reports older than 2 hours do not affect the current wait.</p>
          <h3 class="support-section-title" data-i18n="how.predicted.title">Likely Fast &amp; Likely Slow</h3>
          <p class="support-body" data-i18n="how.predicted.body">When there are no recent reports, PickupRadar may show a Likely Fast or Likely Slow estimate based on pickup type. These are estimates and are clearly labelled.</p>
          <h3 class="support-section-title" data-i18n="how.noLogin.title">No login required</h3>
          <p class="support-body" data-i18n="how.noLogin.body">You do not need an account to use PickupRadar or earn RadarPoints. An optional email account can protect your RadarPoints so they can be recovered on another phone.</p>
          <h3 class="support-section-title" data-i18n="how.help.title">Help other drivers</h3>
          <p class="support-body" data-i18n="how.help.body">Accurate reports help the driver community make better pickup decisions.</p>
          <div class="how-buttons-row hidden" data-how-buttons>
            <button type="button" class="how-btn" data-tutorial-replay data-i18n="how.tutorial.replay">View tutorial again</button>
            <button type="button" class="how-btn" data-how-practice data-i18n="onboarding.practice">Try a practice report</button>
          </div>
        </div>
        <button type="button" data-info-close class="modal-close" data-i18n="common.close">Close</button>
      </div>
    </div>
    <div data-support-modal class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="supportTitle">
      <div class="modal">
        <h2 id="supportTitle" data-i18n="support.kicker">Support / About</h2>
        <div class="support-modal-body">
          <h3 class="support-section-title" data-i18n="support.about.title">PickupRadar</h3>
          <p class="support-body" data-i18n="support.about.body">PickupRadar helps delivery drivers see and report pickup wait times.</p>
          <h3 class="support-section-title" data-i18n="support.email.title">Support email</h3>
          <p class="support-body"><a class="support-link" data-support-email href="mailto:support@pickupradar.com">support@pickupradar.com</a></p>
          <h3 class="support-section-title" data-i18n="support.website.title">Website</h3>
          <p class="support-body"><a class="support-link" data-support-website href="https://pickupradar.com" target="_blank" rel="noopener noreferrer">pickupradar.com</a></p>
          <h3 class="support-section-title" data-i18n="support.privacyPolicy">Privacy Policy</h3>
          <p class="support-body"><a class="support-link" data-support-privacy href="https://pickupradar.com/privacy.html" target="_blank" rel="noopener noreferrer" data-i18n="support.privacyPolicy">Privacy Policy</a></p>
          <h3 class="support-section-title" data-i18n="support.privacy.title">Privacy summary</h3>
          <ul class="info-list support-privacy-list">
            <li data-i18n="support.privacy.noLogin" data-i18n-bullet>No login is required to use PickupRadar or earn RadarPoints</li>
            <li data-i18n="support.privacy.deviceId" data-i18n-bullet>Reports and anonymous RadarPoints are linked to a device ID to reduce spam and keep points associated with this device</li>
            <li data-i18n="support.privacy.reportData" data-i18n-bullet>Wait reports may include venue, platform, wait time, whether the venue starts preparing the order on arrival, and time submitted</li>
            <li data-i18n="support.privacy.locationOfflineQueue" data-i18n-bullet data-i18n-report-radius>While PickupRadar is open, location is used to show nearby pickup points. You can also browse without location. For live wait and venue-status reports, your location is used to verify you are within {distance} of the pickup point. Coordinates used for this check are not saved with wait-report records. If a wait report cannot be sent immediately, it may be saved on your phone with its coordinates for retrying. Queued reports older than 15 minutes are not sent, and the saved report and its coordinates are removed when PickupRadar next checks the queue. PickupRadar does not track your location in the background.</li>
            <li data-i18n="support.privacy.radarProfile" data-i18n-bullet>PickupRadar creates an anonymous Radar profile to track RadarPoints. Creating an account is optional and helps protect and recover your points.</li>
            <li data-i18n="support.privacy.accountEmail" data-i18n-bullet>If you choose to create an account, your email is used for sign-in and account recovery.</li>
            <li data-i18n="support.privacy.usageStats" data-i18n-bullet>Usage statistics are off unless you allow them. If you do, PickupRadar records which days you use the app, your phone type, app version, language and selected city and country. This helps us understand usage and improve PickupRadar. No GPS location is collected for usage statistics, and they are never used for advertising. Switch them off any time in Settings and the recorded data is deleted.</li>
          </ul>
        </div>
        <button type="button" data-support-close class="modal-close" data-i18n="common.close">Close</button>
      </div>
    </div>
`;

function mountPickupRadarPreview(container, options) {
  if (!container) return;
  options = options || {};

  const root = document.createElement('div');
  root.className =
    'preview-root' +
    (options.compact ? ' preview-compact' : ' preview-full-page') +
    (options.large ? ' preview-large' : '');
  root.innerHTML = PREVIEW_MARKUP;
  container.appendChild(root);

  // Pop-ups live in a layer on <body>, outside the scaled phone and the page sections, so they
  // always cover the whole screen and sit above the page. They still belong to this preview.
  const layer = document.createElement('div');
  layer.className = 'preview-modal-layer';
  layer.setAttribute('data-preview-layer', '');
  root.querySelectorAll('.modal-overlay').forEach((overlay) => layer.appendChild(overlay));
  document.body.appendChild(layer);

  function rootFind(selector) {
    return root.querySelector(selector) || layer.querySelector(selector);
  }

  function rootFindAll(selector) {
    return Array.prototype.slice.call(root.querySelectorAll(selector)).concat(
      Array.prototype.slice.call(layer.querySelectorAll(selector))
    );
  }

  // Fit the phone on narrow screens. preview.css computes this with typed calc(), which
  // older iOS Safari, Firefox and Samsung Internet do not support; set the same scale here.
  function fitPreviewToViewport() {
    const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
    const phoneWidth = root.offsetWidth || 418;
    const scale = Math.min(1, Math.max(0.5, (viewportWidth - 24) / phoneWidth));
    root.style.setProperty('--preview-fit-scale', String(scale));
  }
  fitPreviewToViewport();
  window.addEventListener('resize', fitPreviewToViewport);

  const LOGIC = window.PickupRadarLogic;
  if (!LOGIC) {
    rootFind('[data-home-body]').innerHTML =
      '<div class="state-box"><strong>Could not load live data</strong><span>Live data isn\'t available right now.</span><button type="button" class="retry-btn" data-retry>Try again</button></div>';
    rootFind('[data-retry]').addEventListener('click', () => location.reload());
    return;
  }
  const VD = LOGIC.venueDisplay;
  const PRED = LOGIC.venuePrediction;
  const WC = LOGIC.waitColors;
  // Location, distances and the city list use the app's own lib/geo.ts and
  // lib/liveCitySelection.ts. An older cached bundle without them just skips these features.
  const GEO = LOGIC.geo || null;
  const LCS = LOGIC.liveCitySelection || null;
  const CC = LOGIC.countryConfig || null;
  // App: lib/venueSearchRank.ts (1.0.3): accented letters match without their accents,
  // so "caffe nero" finds "Caffè Nero". An older cached bundle keeps the old rule.
  // (Defined here, before anything calls normalise().)
  const SR = LOGIC.venueSearchRank || null;
  // App: lib/adaptiveRowLayout.ts, for the Home tabs (see layoutFilterRow).
  const ARL = LOGIC.adaptiveRowLayout || null;
  let measureCanvas = null;
  const HAS_LOCATION_LOGIC = Boolean(GEO && LCS && CC && navigator.geolocation);

  // ---- Language (app: lib/i18n.tsx + lib/translations, built by tools/build-translations.js) ----
  // i18n/<code>.json are the app's own dictionaries. Missing keys fall back to English.
  const I18N_STORAGE_KEY = 'pickupradar_language_v1';
  const I18N_VERSION = 'c096956';
  const I18N_BASE = options.i18nBase || 'i18n/';
  const RTL_CODES = (CC && CC.RTL_LANGUAGE_CODES) || ['ur', 'ar', 'fa', 'ps', 'prs'];
  const LANGUAGE_ENTRIES = CC && CC.getAllLanguageEntries
    ? CC.getAllLanguageEntries()
    : [{ name: 'English', code: 'en', display: 'English' }];
  const LANGUAGE_CODE_SET = new Set(LANGUAGE_ENTRIES.map((entry) => entry.code));
  const dictionaryCache = {};
  let languageCode = 'en';
  let languageDict = null;
  let englishDict = null;
  let languageRequest = 0;

  function interpolate(template, params) {
    if (!params) return template;
    return template.replace(/\{(\w+)\}/g, (match, token) => {
      const value = params[token];
      return value === undefined || value === null ? match : String(value);
    });
  }

  // t(key, englishFallback, params): selected language, then the app's English, then the fallback.
  function t(key, fallback, params) {
    let value = languageDict && typeof languageDict[key] === 'string' ? languageDict[key] : null;
    if (value === null && englishDict && typeof englishDict[key] === 'string') value = englishDict[key];
    if (value === null) value = fallback || '';
    return interpolate(value, params);
  }

  // US English says "ZIP code" where UK English says "postcode" (same rule as the app, Stage 3).
  // Other languages keep their own translation.
  function cityText(key, fallback) {
    const usEnglish = String(languageCode).toLowerCase().indexOf('en') === 0 &&
      CC && CC.getCountryCodeForCity && CC.getCountryCodeForCity(activeCity) === 'US';
    if (usEnglish && key === 'report.search.placeholder') return 'Name, area or ZIP code';
    if (usEnglish && key === 'missing.postcode') return 'ZIP code';
    return t(key, fallback);
  }

  function refreshCityWording() {
    rootFindAll('[data-i18n-placeholder="report.search.placeholder"]').forEach((el) => {
      el.setAttribute('placeholder', cityText('report.search.placeholder', el.getAttribute('data-i18n-en-placeholder') || 'Name, area or postcode'));
    });
    // Support / About follows the city, like the app (addresses and the report distance).
    applySupportLinks();
    rootFindAll('[data-i18n-report-radius]').forEach((el) => {
      if (!el.hasAttribute('data-i18n-en')) el.setAttribute('data-i18n-en', el.textContent);
      const text = t(el.getAttribute('data-i18n'), el.getAttribute('data-i18n-en'), { distance: reportRadiusText() });
      el.textContent = text.replace(/^\s*[\u2022\u00B7-]\s*/, '');
    });
  }

  // ---- Website-only words (no matching key in the app's dictionaries) ----
  // WEB_TEXT is the English source. Reviewed translations are kept apart from the app's
  // dictionaries, in i18n-web/<code>.json, and only languages listed in i18n-web/manifest.json
  // are loaded (tools/web-translations.js checks and publishes them). Each translation records
  // the English it was made from and is used only while that still matches the text here, so
  // a later English change never shows an outdated translation. Anything else shows English.
  // Blank lines ("\n\n") are paragraph breaks; {city}, {number} and {total} are filled in at
  // runtime and never translated.
  const WEB_I18N_BASE = options.webI18nBase || 'i18n-web/';
  const WEB_TEXT = {
    'getApp.title': 'Get the app',
    'getApp.body': 'Reporting waits and problems is only available in the PickupRadar mobile app.\n\nThe preview on this website is read-only.',
    'getApp.cityAlert': 'Get a launch alert when {city} goes live.\n\nLaunch alerts are set up in the mobile app.',
    'getApp.cityRequest': 'Ask for PickupRadar in your city.\n\nCity requests are sent from the mobile app.',
    'store.iosSoon': 'iPhone app coming soon',
    'store.androidSoon': 'Android coming soon',
    'store.ios': 'Download on the App Store',
    'store.android': 'Get it on Google Play',
    'saved.appOnly': 'Saving pickup points is available in the mobile app.',
    'home.noVenues.title': 'No pickup points yet',
    'home.noVenues.body': 'No active pickup points found for this city.',
    'location.useButton': 'Use my location to see nearby pickup points',
    'location.retryButton': 'Try location again',
    'location.deniedBrowser': 'Location is off. Allow it for this site in your browser settings for nearby distances, or choose a city to browse PickupRadar.',
    'aria.filters': 'Filters',
    'aria.tutorial': 'PickupRadar tutorial',
    'aria.slide': 'Slide {number} of {total}',
    'share.copied': 'Link copied',
  };

  // Until a website translation exists, these use the app's own sentence in other languages
  // (the app's wording says phone settings instead of browser settings).
  const WEB_APP_FALLBACK = {
    'location.useButton': 'onboarding.location.continue',
    'location.retryButton': 'startup.error.retry',
    'location.deniedBrowser': 'home.location.denied',
  };

  const webDictionaryCache = {};
  let webManifestRequest = null;
  let webDict = null;

  function placeholderList(text) {
    return (String(text).match(/\{\w+\}/g) || []).sort().join(',');
  }

  // Keeps only usable entries: known key, non-empty, same English source, same placeholders.
  function readWebStrings(file) {
    const strings = {};
    const source = file && file.strings;
    if (!source || typeof source !== 'object') return strings;
    Object.keys(WEB_TEXT).forEach((id) => {
      const entry = source[id];
      if (!entry || typeof entry.text !== 'string' || !entry.text.trim()) return;
      if (entry.en !== WEB_TEXT[id] || placeholderList(entry.text) !== placeholderList(WEB_TEXT[id])) return;
      strings[id] = entry.text;
    });
    return strings;
  }

  function loadWebManifest() {
    if (!webManifestRequest) {
      webManifestRequest = fetch(WEB_I18N_BASE + 'manifest.json', { credentials: 'omit', cache: 'no-cache' })
        .then((response) => (response.ok ? response.json() : null))
        .then((manifest) => (manifest && manifest.languages && typeof manifest.languages === 'object' ? manifest.languages : {}))
        .catch(() => {
          webManifestRequest = null;
          return {};
        });
    }
    return webManifestRequest;
  }

  // Never throws: a missing or broken website file just means English for those words.
  async function loadWebDictionary(code) {
    if (code === 'en') return null;
    try {
      const languages = await loadWebManifest();
      const entry = languages[code];
      if (!entry || typeof entry.v !== 'string') return null;
      const cacheKey = code + '@' + entry.v;
      if (!webDictionaryCache[cacheKey]) {
        webDictionaryCache[cacheKey] = fetch(WEB_I18N_BASE + encodeURIComponent(code) + '.json?v=' + encodeURIComponent(entry.v), { credentials: 'omit' })
          .then((response) => {
            if (!response.ok) throw new Error('Website language file unavailable');
            return response.json();
          })
          .then(readWebStrings)
          .catch((error) => {
            delete webDictionaryCache[cacheKey];
            throw error;
          });
      }
      return await webDictionaryCache[cacheKey];
    } catch (error) {
      return null;
    }
  }

  function webTextInfo(id, params) {
    let text = webDict && typeof webDict[id] === 'string' ? webDict[id] : null;
    let translated = text !== null;
    const appKey = WEB_APP_FALLBACK[id];
    if (text === null && languageCode !== 'en' && appKey && languageDict && typeof languageDict[appKey] === 'string') {
      text = languageDict[appKey];
      translated = true;
    }
    if (text === null) {
      text = WEB_TEXT[id] || '';
      translated = languageCode === 'en';
    }
    return { text: interpolate(text, params), translated };
  }

  function webText(id, params) {
    return webTextInfo(id, params).text;
  }

  // Escaped HTML with paragraph breaks. Values such as the city name are escaped as well.
  function webHtml(id, params) {
    return escapeHtml(webText(id, params)).replace(/\n\n/g, '<br><br>');
  }

  // English shown inside another language is marked lang="en" dir="ltr" for screen readers
  // and right-to-left screens; a translated message takes the screen's language.
  function webLangAttrs(id) {
    return webTextInfo(id).translated ? '' : ' lang="en" dir="ltr"';
  }

  function markWebLanguage(el, id) {
    if (!el) return;
    if (webTextInfo(id).translated) {
      el.removeAttribute('lang');
      el.removeAttribute('dir');
    } else {
      el.setAttribute('lang', 'en');
      el.setAttribute('dir', 'ltr');
    }
  }

  function isRtlLanguage(code) {
    return RTL_CODES.indexOf(code) !== -1;
  }

  function languageDisplayName(code) {
    const entry = LANGUAGE_ENTRIES.find((item) => item.code === code);
    return entry ? entry.display : 'English';
  }

  async function loadDictionary(code) {
    if (dictionaryCache[code]) return dictionaryCache[code];
    const response = await fetch(I18N_BASE + encodeURIComponent(code) + '.json?v=' + I18N_VERSION, { credentials: 'omit' });
    if (!response.ok) throw new Error('Language file unavailable');
    const dict = await response.json();
    if (!dict || typeof dict !== 'object') throw new Error('Language file unavailable');
    dictionaryCache[code] = dict;
    return dict;
  }

  function readSavedLanguage() {
    try {
      const saved = localStorage.getItem(I18N_STORAGE_KEY);
      return saved && LANGUAGE_CODE_SET.has(saved) ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function saveLanguageChoice(code) {
    try {
      localStorage.setItem(I18N_STORAGE_KEY, code);
    } catch (error) {
      // Storage blocked: the choice still applies until the page is closed.
    }
  }

  // App: mapPhoneLocaleToPickupRadarCode (lib/i18n.tsx), applied to the browser's languages.
  function mapLocaleToLanguageCode(tag) {
    const parts = String(tag || '').replace(/_/g, '-').toLowerCase().split('-').filter(Boolean);
    const lang = parts[0];
    if (!lang) return null;
    const has = (part) => parts.indexOf(part) !== -1;
    if (lang === 'tl' || lang === 'fil') return 'tl';
    if (lang === 'prs') return 'prs';
    if (lang === 'fa' && has('af')) return 'prs';
    if (lang === 'zh') return has('hant') || has('tw') || has('hk') || has('mo') ? 'zh-Hant' : 'zh-Hans';
    if (lang === 'pa') {
      if (has('arab')) return null;
      if (has('guru')) return 'pa';
      if (has('pk')) return null;
      return 'pa';
    }
    if (lang === 'no' || lang === 'nn') return LANGUAGE_CODE_SET.has('nb') ? 'nb' : null;
    return LANGUAGE_CODE_SET.has(lang) ? lang : null;
  }

  function detectBrowserLanguage() {
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]) || [];
    for (const tag of list) {
      const code = mapLocaleToLanguageCode(tag);
      if (code) return code;
    }
    return null;
  }

  // App order: saved choice, then the device (browser) language, then English.
  function initialLanguage() {
    return readSavedLanguage() || detectBrowserLanguage() || 'en';
  }

  async function setLanguage(code, settings) {
    if (!LANGUAGE_CODE_SET.has(code)) return false;
    const persist = !settings || settings.persist !== false;
    const request = ++languageRequest;
    try {
      const dicts = await Promise.all([code === 'en' ? null : loadDictionary(code), loadDictionary('en'), loadWebDictionary(code)]);
      if (request !== languageRequest) return false;
      englishDict = dicts[1];
      languageDict = code === 'en' ? englishDict : dicts[0];
      webDict = dicts[2];
      languageCode = code;
    } catch (error) {
      // Keep the current language if a file can't be loaded.
      return false;
    }
    if (persist) {
      saveLanguageChoice(code);
      // Same-tab pages (the website header) do not receive a storage event.
      try {
        window.dispatchEvent(new CustomEvent('pickupradar-language', { detail: { code: code } }));
      } catch (error) {
        // The saved choice still applies on the next load.
      }
    }
    applyLanguage();
    return true;
  }

  function applyStaticTranslations() {
    rootFindAll('[data-i18n]').forEach((el) => {
      if (!el.hasAttribute('data-i18n-en')) el.setAttribute('data-i18n-en', el.textContent);
      const params = el.hasAttribute('data-i18n-report-radius') ? { distance: reportRadiusText() } : undefined;
      let text = t(el.getAttribute('data-i18n'), el.getAttribute('data-i18n-en'), params);
      // App privacy lines start with "• "; the list already draws a bullet.
      if (el.hasAttribute('data-i18n-bullet')) text = text.replace(/^\s*[\u2022\u00B7-]\s*/, '');
      el.textContent = text;
    });
    // Pop-ups follow the language direction; website-only English parts keep lang="en" dir="ltr".
    rootFindAll('.modal').forEach((modal) => {
      modal.setAttribute('dir', isRtlLanguage(languageCode) ? 'rtl' : 'ltr');
      modal.setAttribute('lang', languageCode);
    });
    rootFindAll('[data-i18n-placeholder]').forEach((el) => {
      if (!el.hasAttribute('data-i18n-en-placeholder')) el.setAttribute('data-i18n-en-placeholder', el.getAttribute('placeholder') || '');
      el.setAttribute('placeholder', cityText(el.getAttribute('data-i18n-placeholder'), el.getAttribute('data-i18n-en-placeholder')));
    });
    rootFindAll('[data-i18n-aria]').forEach((el) => {
      if (!el.hasAttribute('data-i18n-en-aria')) el.setAttribute('data-i18n-en-aria', el.getAttribute('aria-label') || '');
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'), el.getAttribute('data-i18n-en-aria')));
    });
    rootFindAll('[data-language-label]').forEach((el) => {
      el.textContent = languageDisplayName(languageCode);
    });
    applySupportLinks();
    rootFindAll('[data-web-text]').forEach((el) => {
      const id = el.getAttribute('data-web-text');
      el.textContent = webText(id);
      markWebLanguage(el, id);
    });
    rootFindAll('[data-web-aria]').forEach((el) => {
      el.setAttribute('aria-label', webText(el.getAttribute('data-web-aria'), {
        number: el.getAttribute('data-web-number'),
        total: el.getAttribute('data-web-total'),
      }));
    });
  }

  // App: formatReportRadius(getDistanceUnitForCity(city)), "0.5 mi" or "0.8 km".
  function reportRadiusText() {
    if (GEO && GEO.formatReportRadius && CC && CC.getDistanceUnitForCity) {
      return GEO.formatReportRadius(CC.getDistanceUnitForCity(activeCity));
    }
    return '0.5 mi';
  }

  // App: lib/supportLinks.ts. UK cities use the .co.uk addresses, every other city .com.
  function supportLinksForCity(city) {
    const uk = Boolean(CC && CC.getCountryForCity && CC.getCountryForCity(city) === 'UK');
    const host = uk ? 'pickupradar.co.uk' : 'pickupradar.com';
    return { email: 'support@' + host, website: 'https://' + host, host: host, privacy: 'https://' + host + '/privacy.html' };
  }

  function applySupportLinks() {
    const links = supportLinksForCity(activeCity);
    rootFindAll('[data-support-email]').forEach((el) => {
      el.setAttribute('href', 'mailto:' + links.email);
      el.textContent = links.email;
    });
    rootFindAll('[data-support-website]').forEach((el) => {
      el.setAttribute('href', links.website);
      el.textContent = links.host;
    });
    rootFindAll('[data-support-privacy]').forEach((el) => el.setAttribute('href', links.privacy));
  }

  const APP_STORE_URL = '';
  const PLAY_STORE_URL = '';

  const SUPABASE_URL = 'https://jvsseskherxmtcuumldq.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2c3Nlc2toZXJ4bXRjdXVtbGRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1MTQwMTcsImV4cCI6MjA5NDA5MDAxN30.lsbs-umYa1a05GUi3sLZUvS609XlyPQjrcgAPp7HvOU';
  // One preview for both websites (21 Dec 2026): the same code and look on pickupradar.com
  // and pickupradar.co.uk. Only the city shown and the site's own address differ; the page
  // names its site with options.site ('us' or 'uk').
  const SITE_CONFIGS = {
    // pickupradar.com is the international site: Chicago when the visitor's country is unknown.
    us: {
      defaultCity: 'Chicago',
      cities: ['Chicago'],
      origin: 'https://pickupradar.com',
      // App: the US city list in Browse cities.
      gpsCountryIso: 'US',
      // The nearest live city can be any live city (the website can't detect the country).
      nearestCountry: null,
      // Well-known chains first when there are no nearby or reported venues to show.
      venueOrder: ["McDonald's", 'Chipotle Mexican Grill', 'Chick-fil-A', 'Starbucks Coffee Company', 'Popeyes Louisiana Kitchen', 'Taco Bell', 'Shake Shack River North'],
    },
    uk: {
      defaultCity: 'Milton Keynes',
      cities: ['Milton Keynes'],
      origin: 'https://pickupradar.co.uk',
      gpsCountryIso: 'GB',
      nearestCountry: 'UK',
      venueOrder: ["McDonald's", 'KFC', 'Greggs', "Nando's", 'Tesco Express', 'Subway', 'Burger King'],
    },
  };
  const SITE = SITE_CONFIGS[options.site] ||
    (/\.co\.uk$/i.test(window.location.hostname) ? SITE_CONFIGS.uk : SITE_CONFIGS.us);
  const DEFAULT_CITY = SITE.defaultCity;
  const SITE_CITIES = SITE.cities;
  const CITY_STORAGE_KEY = 'pickupradar_active_city';

  const TAG_LABELS = {
    order_already_collected: 'Order already collected',
    slow_staff: 'Slow staff',
    order_not_started: 'Order not started',
    large_order: 'Large/business order',
    parking_difficult: 'Parking difficult',
    staff_quick_today: 'Staff quick today',
    drive_thru_busy: 'Drive-thru busy',
    staff_issue: 'Staff issue',
  };

  const VENUE_ORDER = SITE.venueOrder;

  const CURATED_FALLBACK_LIMIT = 6;
  // Same caps as the app's Home screen (HOME_TAB_LIMITS / NEARBY_WITH_LOCATION_LIMIT).
  const HOME_TAB_LIMITS = { All: 12, Fast: 12, Slow: 12 };
  const NEARBY_WITH_LOCATION_LIMIT = 30;
  const MAX_LIVE_REPORT_DISTANCE_MILES = GEO ? GEO.MAX_LIVE_REPORT_DISTANCE_MILES : 0.5;
  const NEAREST_CITY_MAX_MILES = 35;
  const BRAND_PRIORITY = ["McDonald's", 'KFC', 'Burger King', 'Subway', 'Greggs', 'Taco Bell', 'Popeyes', "Pepe's", 'Dixy', 'German Doner Kebab', 'Starbucks', 'Costa', 'Co-op', 'Tesco', "Sainsbury's", 'One Stop'];
  const NORMALIZED_BRAND_PRIORITY = BRAND_PRIORITY.map((brand) => normalise(brand));

  const WAIT_BUCKETS = ['<5 min', '5-10 min', '10-15 min', '15+ min'];
  const WAIT_BUCKET_LABELS = {
    '<5 min': '<5',
    '5-10 min': '5–10',
    '10-15 min': '10–15',
    '15+ min': '15+',
  };
  // App: get_public_delivery_platforms(p_country_code, p_city). Same lists, order and
  // colours as the database returns for each country (checked 2 Nov 2026).
  const PLATFORMS_BY_COUNTRY = {
    GB: ['Uber Eats', 'Deliveroo', 'Just Eat'],
    US: ['DoorDash', 'Uber Eats', 'Grubhub'],
  };
  const PLATFORM_COLORS = {
    'Uber Eats': { selected: '#06C167', unselectedBg: 'rgba(6, 193, 103, 0.14)', border: 'rgba(6, 193, 103, 0.55)', darkText: true },
    Deliveroo: { selected: '#00CCBC', unselectedBg: 'rgba(0, 204, 188, 0.14)', border: 'rgba(0, 204, 188, 0.55)', darkText: true },
    'Just Eat': { selected: '#F36D00', unselectedBg: 'rgba(243, 109, 0, 0.14)', border: 'rgba(243, 109, 0, 0.55)', darkText: true },
    DoorDash: { selected: '#FF3008', unselectedBg: 'rgba(255, 48, 8, 0.16)', border: 'rgba(255, 48, 8, 0.60)', darkText: false },
    Grubhub: { selected: '#F63440', unselectedBg: 'rgba(246, 52, 64, 0.16)', border: 'rgba(246, 52, 64, 0.60)', darkText: false },
  };
  function platformsForCity(city) {
    const code = CC && CC.getCountryCodeForCity ? CC.getCountryCodeForCity(city) : 'GB';
    return PLATFORMS_BY_COUNTRY[code] || [];
  }
  const ISSUE_OPTIONS = [
    { key: 'wrong_address', label: 'Wrong address' },
    { key: 'wrong_branch', label: 'Wrong branch/name' },
    { key: 'duplicate_venue', label: 'Duplicate venue' },
    { key: 'closed_permanently', label: 'Permanently closed' },
    { key: 'uses_own_drivers', label: 'Uses own drivers' },
    { key: 'other', label: 'Other' },
  ];

  let liveCities = [];
  // Browser location (only if the visitor allows it). Used in this browser only, to sort
  // and label pickup points by distance like the app. It is never sent anywhere.
  let userCoords = null;
  let locationStatus = 'idle';
  let activeCity = DEFAULT_CITY;
  let venueStats = [];
  let selectedFilter = 'All';
  let loadError = null;
  let previousScreen = 'home';
  let searchReturnScreen = 'home';
  let reportBackScreen = 'home';
  let reportVenueId = null;
  let currentReportVenue = null;
  let reportFormState = {
    waitBucket: null,
    platform: '',
    orderMadeWhenDriverArrives: false,
    problemExpanded: false,
    selectedProblemAction: null,
    issueExpanded: false,
    selectedIssueType: null,
    issueNote: '',
  };
  let missingVenueExpanded = false;
  let suggestionVenueName = '';
  let suggestionVenueAddress = '';
  let suggestionVenuePostcode = '';
  let suggestionVenueNote = '';
  let lastMissingVenueQuery = '';
  let applyingHistory = false;
  // Venue rows for the city on screen, kept so live updates only re-fetch the stats.
  let lastVenueRows = null;
  let lastStatsRows = null;
  let cityLoadInFlight = false;
  let cityLoadGeneration = 0;
  let lastStatsRefreshAt = 0;
  // Tutorial (app.html only): true while the tutorial or the location screen is showing.
  let onboardingActive = false;
  // Shared venue link: /app.html?city=<city>&venue=<venue id> opens that pickup point.
  // Only on pages that ask for it (the full live preview), and only a real venue id.
  let deepLinkVenueId = (function readDeepLinkVenue() {
    if (!options.deepLink) return null;
    try {
      const id = new URLSearchParams(window.location.search).get('venue');
      return id && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id) ? id.toLowerCase() : null;
    } catch (error) {
      return null;
    }
  })();
  let activeDialog = null;
  let dialogReturnFocus = null;
  let dialogReturnSelector = null;

  const cityPillBtn = rootFind('[data-city-pill]');
  const cityListBody = rootFind('[data-city-list]');
  const citySearchInput = rootFind('[data-city-search]');
  const homeBody = rootFind('[data-home-body]');
  const searchBody = rootFind('[data-search-body]');
  const searchInput = rootFind('[data-search-input]');
  const searchClearBtn = rootFind('[data-search-clear]');
  const searchHeading = rootFind('[data-search-heading]');
  const searchEmpty = rootFind('[data-search-empty]');
  const missingZero = rootFind('[data-missing-zero]');
  const missingResults = rootFind('[data-missing-results]');
  const reportBody = rootFind('[data-report-body]');
  const reportFooter = rootFind('[data-report-footer]');
  const homeScreen = rootFind('[data-screen="home"]');
  const cityScreen = rootFind('[data-screen="city"]');
  const searchScreen = rootFind('[data-screen="search"]');
  const reportWaitScreen = rootFind('[data-screen="report-wait"]');
  const onboardingScreen = rootFind('[data-screen="onboarding"]');
  const locationIntroScreen = rootFind('[data-screen="location-intro"]');
  const practiceScreen = rootFind('[data-screen="practice"]');
  const downloadModal = rootFind('[data-download-modal]');
  const infoModal = rootFind('[data-info-modal]');
  const supportModal = rootFind('[data-support-modal]');
  const supportMode = options.supportMode === 'modal' ? 'modal' : 'link';

  // Every request has a time limit, the answer's body included (fetch has none of its own), so a
  // connection that stalls ends in "Try again" and not in a page that keeps loading. Same limits
  // as the app: 45 seconds for a page of 1,000 pickup points, 20 for everything else.
  const REQUEST_TIMEOUT_MS = 20000;
  const VENUE_PAGE_TIMEOUT_MS = 45000;

  async function supabaseRequest(path, init, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(SUPABASE_URL + '/rest/v1' + path, {
        ...init,
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: 'Bearer ' + SUPABASE_ANON_KEY,
          ...init.headers,
        },
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error('Live data request failed (' + response.status + ')');
      }
      const text = await response.text();
      return text ? JSON.parse(text) : [];
    } finally {
      clearTimeout(timer);
    }
  }

  function supabaseGet(path, timeoutMs) {
    return supabaseRequest(path, { method: 'GET' }, timeoutMs || REQUEST_TIMEOUT_MS);
  }

  function supabasePost(path, body) {
    return supabaseRequest(
      path,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
      REQUEST_TIMEOUT_MS
    );
  }

  async function loadLiveCities() {
    return SITE_CITIES.slice();
  }


  function normalise(value) {
    if (SR) return SR.normaliseSearchText(String(value || ''));
    return String(value || '').toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
  }

  function compact(value) {
    if (SR) return SR.compactSearchText(String(value || ''));
    return normalise(value).replace(/\s+/g, '');
  }

  function venueDistanceFn() {
    if (!userCoords || !GEO) return undefined;
    return function (venue) {
      const coords = venueCoords(venue);
      return coords ? GEO.distanceInMiles(userCoords, coords) : null;
    };
  }

  function getBrandRank(venue) {
    const brandText = normalise(String(venue.brand || venue.name || ''));
    const matchedIndex = NORMALIZED_BRAND_PRIORITY.findIndex((brand) => {
      return brandText === brand || brandText.includes(brand);
    });
    return matchedIndex === -1 ? 999 : matchedIndex;
  }

  function effectiveStatus(venue) {
    return PRED.getEffectiveVenueStatus(venue, Date.now());
  }

  function getVenueSearchText(venue) {
    return [venue.name, venue.brand, venue.area, venue.zone, venue.branch, venue.postcode, venue.address]
      .filter(Boolean)
      .map((value) => String(value));
  }

  function isValidReportVenue(venue) {
    if (venue.is_active === false) return false;
    if ((venue.city || '').trim().toLowerCase() !== activeCity.trim().toLowerCase()) return false;
    const name = String(venue.name || '').toLowerCase();
    if (name.includes('domino') || name.includes('b&m') || name.includes('b & m')) return false;
    return true;
  }

  function eligibleReportVenues() {
    return venueStats.filter(isValidReportVenue);
  }

  // Sorted once when a city is loaded: with 5,000 pickup points this is the slow part.
  function sortVenueRows(venueRows) {
    const orderIndex = new Map(VENUE_ORDER.map((name, index) => [name, index]));
    return [...venueRows].sort((a, b) => {
      const aIndex = orderIndex.get(a.name) ?? Number.MAX_SAFE_INTEGER;
      const bIndex = orderIndex.get(b.name) ?? Number.MAX_SAFE_INTEGER;
      if (aIndex !== bIndex) return aIndex - bIndex;
      return a.name.localeCompare(b.name);
    });
  }

  /** The pickup points (already in order) with their latest waits. */
  function buildVenueStats(orderedVenues, statsRows) {
    const now = Date.now();
    const statsByVenueId = new Map();
    for (const row of statsRows) {
      if (row && row.venue_id) statsByVenueId.set(row.venue_id, row);
    }

    return orderedVenues.map((venue) => {
      const s = statsByVenueId.get(venue.id) || null;
      const reportTime = s && s.last_report_at ? new Date(s.last_report_at).getTime() : NaN;
      const lastReportAt = Number.isFinite(reportTime) ? s.last_report_at : null;
      const lastReportMinutes = Number.isFinite(reportTime)
        ? Math.max(0, Math.floor((now - reportTime) / 60000))
        : null;
      const isLive = WC.isLocallyLiveWait(
        { currentWaitMinutes: s?.current_wait_minutes ?? null, lastReportAt },
        now
      );
      const currentWaitMinutes = isLive ? s.current_wait_minutes : null;
      const recentConsensusStatus =
        s?.recent_consensus_status === 'fast' || s?.recent_consensus_status === 'slow'
          ? s.recent_consensus_status
          : null;
      const currentWaitLabel =
        currentWaitMinutes === null
          ? 'No recent data'
          : currentWaitMinutes < 5
            ? '<5 min'
            : currentWaitMinutes < 10
              ? '5–10 min'
              : currentWaitMinutes < 15
                ? '10–15 min'
                : '15+ min';
      const reports2hCount = s?.reports_2h_count ?? 0;
      const confidence =
        reports2hCount === 0 ? 'No recent data' : reports2hCount === 1 ? 'Low' : reports2hCount <= 3 ? 'Medium' : 'High';
      const rawTagCounts = Array.isArray(s?.tag_counts) ? s.tag_counts : [];
      const tagCounts = rawTagCounts
        .filter((row) => row && typeof row.tagKey === 'string')
        .map((row) => ({ tagKey: row.tagKey, label: TAG_LABELS[row.tagKey] || row.tagKey, count: row.count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 3);

      return {
        ...venue,
        currentWaitMinutes,
        currentWaitLabel,
        reportsToday: s?.reports_today ?? 0,
        reports2hCount,
        lastReportAt,
        lastReportMinutes,
        recentConsensusStatus,
        confidence,
        leftEarlyWarning: s?.left_early_warning === true,
        madeWhenDriverArrivesBadge: s?.made_when_driver_arrives_badge === true,
        closedWarning: s?.closed_warning === true,
        systemDownWarning: s?.system_down_warning === true,
        tagCounts,
      };
    });
  }

  function toCoordNumber(value) {
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    if (typeof value === 'string' && value.trim() !== '') {
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
  }

  function venueCoords(venue) {
    const lat = toCoordNumber(venue.lat);
    const lng = toCoordNumber(venue.lng);
    if (lat === null || lng === null) return null;
    return { lat: lat, lng: lng };
  }

  function withDistance(venue) {
    const coords = userCoords ? venueCoords(venue) : null;
    return { ...venue, distanceMiles: coords ? GEO.distanceInMiles(userCoords, coords) : null };
  }

  function distanceUnit() {
    return CC ? CC.getDistanceUnitForCity(activeCity) : 'mi';
  }

  // App: HomeScreen sortByDistance (coords first, no-coords after).
  function sortByDistance(list) {
    return list.map(withDistance).sort((a, b) => {
      const aDist = a.distanceMiles;
      const bDist = b.distanceMiles;
      if (aDist === null) return bDist === null ? 0 : 1;
      if (bDist === null) return -1;
      return aDist - bDist;
    });
  }

  // App: HomeScreen sortByFastSlowRelevance (location ON only).
  function sortByFastSlowRelevance(list) {
    const now = Date.now();
    const bucket = (dist) => (dist === null ? 3 : dist <= 2 ? 0 : dist <= 5 ? 1 : 2);
    return list.map(withDistance).sort((a, b) => {
      const bucketDiff = bucket(a.distanceMiles) - bucket(b.distanceMiles);
      if (bucketDiff !== 0) return bucketDiff;
      const aReal = WC.isLocallyLiveWait(a, now);
      const bReal = WC.isLocallyLiveWait(b, now);
      if (aReal !== bReal) return aReal ? -1 : 1;
      if (aReal && bReal) {
        const aLast = a.lastReportMinutes ?? Number.POSITIVE_INFINITY;
        const bLast = b.lastReportMinutes ?? Number.POSITIVE_INFINITY;
        if (aLast !== bLast) return aLast - bLast;
      }
      const aCloser = a.distanceMiles === null ? Number.POSITIVE_INFINITY : a.distanceMiles;
      const bCloser = b.distanceMiles === null ? Number.POSITIVE_INFINITY : b.distanceMiles;
      if (aCloser !== bCloser) return aCloser - bCloser;
      return 0;
    });
  }

  // App (HomeScreen.tsx): a venue with a recent closed or tablet/server report is not listed on
  // Fast or Slow because of an estimate alone. Venues with a live report are listed as before.
  function isWarned(venue) {
    return Boolean(venue.closedWarning || venue.systemDownWarning);
  }

  function getVisibleVenues(filter) {
    const venues = venueStats;

    if (userCoords && filter === 'All') {
      return sortByDistance(venues).slice(0, NEARBY_WITH_LOCATION_LIMIT);
    }
    if (userCoords && (filter === 'Fast' || filter === 'Slow')) {
      const wanted = filter === 'Fast' ? 'fast' : 'slow';
      const live = venues.filter((venue) => venue.currentWaitMinutes !== null && effectiveStatus(venue) === wanted);
      const predicted = venues
        .filter((venue) => venue.currentWaitMinutes === null && effectiveStatus(venue) === wanted && !isWarned(venue))
        .map((venue) => ({ ...venue, isPredictedFallback: true }));
      return sortByFastSlowRelevance([...live, ...predicted]).slice(0, HOME_TAB_LIMITS[filter]);
    }

    if (filter === 'All') {
      const liveNearby = venues
        .filter((venue) => venue.lastReportMinutes !== null && venue.lastReportMinutes <= 1440)
        .sort((a, b) => (a.lastReportMinutes ?? Infinity) - (b.lastReportMinutes ?? Infinity));
      const liveNearbyIds = new Set(liveNearby.map((venue) => venue.id));
      const fallbackNearby = venues
        .filter((venue) => !liveNearbyIds.has(venue.id))
        .filter((venue) => venue.currentWaitMinutes === null && effectiveStatus(venue) !== null)
        .slice(0, Math.min(CURATED_FALLBACK_LIMIT, Math.max(0, HOME_TAB_LIMITS.All - liveNearby.length)))
        .map((venue) => ({ ...venue, isPredictedFallback: true }));
      return [...liveNearby, ...fallbackNearby].slice(0, HOME_TAB_LIMITS.All);
    }

    if (filter === 'Fast') {
      const liveFast = venues
        .filter((venue) => venue.currentWaitMinutes !== null && effectiveStatus(venue) === 'fast')
        .sort((a, b) => (a.currentWaitMinutes ?? Infinity) - (b.currentWaitMinutes ?? Infinity));
      const fallbackFast = venues
        .filter((venue) => venue.currentWaitMinutes === null && effectiveStatus(venue) === 'fast' && !isWarned(venue))
        .slice(0, Math.min(CURATED_FALLBACK_LIMIT, Math.max(0, HOME_TAB_LIMITS.Fast - liveFast.length)))
        .map((venue) => ({ ...venue, isPredictedFallback: true }));
      return [...liveFast, ...fallbackFast].slice(0, HOME_TAB_LIMITS.Fast);
    }

    if (filter === 'Slow') {
      const liveSlow = venues
        .filter((venue) => venue.currentWaitMinutes !== null && effectiveStatus(venue) === 'slow')
        .sort((a, b) => (b.currentWaitMinutes ?? -1) - (a.currentWaitMinutes ?? -1));
      const fallbackSlow = venues
        .filter((venue) => venue.currentWaitMinutes === null && effectiveStatus(venue) === 'slow' && !isWarned(venue))
        .slice(0, Math.min(CURATED_FALLBACK_LIMIT, Math.max(0, HOME_TAB_LIMITS.Slow - liveSlow.length)))
        .map((venue) => ({ ...venue, isPredictedFallback: true }));
      return [...liveSlow, ...fallbackSlow].slice(0, HOME_TAB_LIMITS.Slow);
    }

    return venues.slice(0, HOME_TAB_LIMITS.All);
  }

  // App: formatLastReport (HomeScreen.tsx).
  function formatEvidenceTime(minutes) {
    if (minutes < 60) return t('home.time.minutesAgo', '{minutes}m ago', { minutes: Math.max(1, minutes) });
    return t('home.time.hoursAgo', '{hours}h ago', { hours: Math.floor(minutes / 60) });
  }

  // App: WAIT_BUCKET_TRANSLATION_KEYS.
  function waitRangeLabel(minutes) {
    if (minutes < 5) return t('wait.range.under5', '<5 min');
    if (minutes < 10) return t('wait.range.fiveToTen', '5\u201310 min');
    if (minutes < 15) return t('wait.range.tenToFifteen', '10\u201315 min');
    return t('wait.range.fifteenPlus', '15+ min');
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Right-to-left languages: keep "+10 RP" in reading order inside a translated sentence.
  // Takes escaped text and wraps only the amount; the sentence itself is unchanged.
  function isolateRpAmounts(escapedText) {
    return escapedText.replace(/\+\d+ RP/g, '<bdi dir="ltr">$&</bdi>');
  }

  function renderVenueCard(item, index, mode) {
    const now = Date.now();
    const hasRealWaitData = WC.isLocallyLiveWait(item, now);
    const status = effectiveStatus(item);
    const waitColors = hasRealWaitData
      ? WC.getWaitColorsFromMinutes(item.currentWaitMinutes)
      : status === 'fast'
        ? WC.LIKELY_FAST_WAIT_PILL
        : status === 'slow'
          ? WC.LIKELY_SLOW_WAIT_PILL
          : null;
    const waitBadgeText = hasRealWaitData
      ? waitRangeLabel(item.currentWaitMinutes)
      : status === 'fast'
        ? t('home.likelyFast', 'Likely fast')
        : status === 'slow'
          ? t('home.likelySlow', 'Likely slow')
          : '';
    const reportTimestampMs = item.lastReportAt ? new Date(item.lastReportAt).getTime() : NaN;
    const liveReportMinutes = Number.isFinite(reportTimestampMs)
      ? Math.max(0, Math.floor((now - reportTimestampMs) / 60000))
      : item.lastReportMinutes;
    const hasFreshEvidence =
      hasRealWaitData && item.reports2hCount > 0 && liveReportMinutes !== null && liveReportMinutes < 120;
    const evidenceText = hasFreshEvidence
      ? t(item.reports2hCount === 1 ? 'home.reportCount.one' : 'home.reportCount.other',
        item.reports2hCount === 1 ? '{count} report · {time}' : '{count} reports · {time}',
        { count: item.reports2hCount, time: formatEvidenceTime(liveReportMinutes) })
      : '';
    const title = mode === 'home'
      ? VD.cleanVenueName(item, activeCity, venueStats)
      : VD.getVenueDisplayName(item, activeCity, venueStats);
    const area = VD.getVenueHomeLocationLabel(item, venueStats, activeCity);
    const tint = WC.getHomeVenueCardWaitTint(item, now);
    const iconColor = WC.getVenueWaitIconColor(item, now, status);
    const cardStyle = tint
      ? 'background:' + tint.backgroundColor + ';border-color:' + tint.borderColor + ';'
      : '';
    let badges = '';
    if (item.madeWhenDriverArrivesBadge) {
      badges += '<span class="urgent-badge">' + escapeHtml(t('report.orderStartsOnArrival.title', 'Order starts after arrival')) + '</span>';
    }
    if (item.closedWarning) {
      badges += '<span class="urgent-badge">' + escapeHtml(t('home.badge.closedRecently', 'Reported closed recently')) + '</span>';
    }
    if (item.systemDownWarning) {
      badges += '<span class="urgent-badge">' + escapeHtml(t('home.badge.systemIssue', 'Tablet/server issue reported')) + '</span>';
    }
    const hasDistance = userCoords && typeof item.distanceMiles === 'number' && Number.isFinite(item.distanceMiles);
    const canShowReportRpPrompt = hasDistance && item.distanceMiles <= MAX_LIVE_REPORT_DISTANCE_MILES && !waitBadgeText;
    const distanceHtml = hasDistance
      ? '<span class="venue-distance" style="color:' + (GEO.getDistanceTextColor(item.distanceMiles) || '#8FB5D7') + ';">' +
        escapeHtml(GEO.formatDistance(item.distanceMiles, distanceUnit())) +
        '</span>'
      : '';
    // App: showPredictionPill. The estimate pill is hidden next to a closed or tablet/server
    // report. Report needed (below) still uses waitBadgeText, so it is unchanged.
    const showPill = Boolean(waitBadgeText) && (hasRealWaitData || !isWarned(item));
    const pill = showPill
      ? '<span class="wait-badge"' + (hasRealWaitData ? ' dir="ltr"' : '') + ' style="background:' + waitColors.backgroundColor + ';color:' + waitColors.color + ';">' +
        escapeHtml(waitBadgeText) +
        '</span>'
      : canShowReportRpPrompt
        ? '<span class="report-rp-prompt">' + isolateRpAmounts(escapeHtml(t('home.reportRpPrompt', 'Report needed · +15 RP'))) + '</span>'
        : '<span class="no-recent-wait">' + escapeHtml(t('home.noRecentWait', 'No recent wait')) + '</span>';

    return (
      '<article class="venue-card" style="' + cardStyle + '" data-venue-id="' + escapeHtml(item.id) + '" tabindex="0" role="button">' +
      '<div class="venue-title-row">' +
      '<span class="venue-type-icon" style="color:' + iconColor + ';">' +
      prIcon(VD.getVenueTypeIconName(item.venue_type), 18) +
      '</span>' +
      '<div class="venue-identity">' +
      '<h3 class="venue-name">' + escapeHtml(title) + '</h3>' +
      (area ? '<p class="venue-area">' + escapeHtml(area) + '</p>' : '') +
      '</div>' +
      distanceHtml +
      '</div>' +
      badges +
      '<div class="card-bottom">' +
      (evidenceText ? '<p class="evidence-line">' + escapeHtml(evidenceText) + '</p>' : '<span class="evidence-line"></span>') +
      pill +
      '</div></article>'
    );
  }

  function bindVenueCards(target, origin) {
    target.querySelectorAll('.venue-card').forEach((card) => {
      const open = () => {
        const backScreen = origin === 'search' && searchReturnScreen === 'report-wait' ? reportBackScreen : origin;
        openReportWait(card.getAttribute('data-venue-id'), backScreen);
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          open();
        }
      });
    });
  }

  function renderHomeList() {
    if (loadError) {
      homeBody.innerHTML =
        '<div class="state-box"><strong>' + escapeHtml(t('startup.error.title', "Can't connect right now")) + '</strong><span>' +
        escapeHtml(t('startup.error.body', 'Check your internet connection and try again.')) +
        '</span><button type="button" class="retry-btn" data-retry>' + escapeHtml(t('startup.error.retry', 'Try again')) + '</button></div>';
      rootFind('[data-retry]').addEventListener('click', () => {
        loadCityData(activeCity).catch((error) => {
          console.error(error);
          loadError = "Live data isn't available right now.";
          renderHomeList();
        });
      });
      return;
    }

    if (selectedFilter === 'Saved') {
      homeBody.innerHTML =
        '<div class="state-box"><strong>' + escapeHtml(t('home.saved.empty.title', 'No saved pickup points yet')) + '</strong><span' + webLangAttrs('saved.appOnly') + '>' +
        escapeHtml(webText('saved.appOnly')) + '</span></div>';
      return;
    }

    if (venueStats.length === 0) {
      homeBody.innerHTML =
        '<div class="state-box"><strong' + webLangAttrs('home.noVenues.title') + '>' + escapeHtml(webText('home.noVenues.title')) + '</strong>' +
        '<span' + webLangAttrs('home.noVenues.body') + '>' + escapeHtml(webText('home.noVenues.body')) + '</span></div>';
      return;
    }

    const visible = getVisibleVenues(selectedFilter);
    if (visible.length === 0) {
      const empty = selectedFilter === 'Fast'
        ? [t('home.empty.fast.title', 'No likely fast pickups'), t('home.empty.fast.helper', 'Try Nearby or Slow.')]
        : selectedFilter === 'Slow'
          ? [t('home.empty.slow.title', 'No likely slow pickups'), t('home.empty.slow.helper', 'Try Nearby or Fast.')]
          : [t('home.empty.default.title', 'No pickup points found'), t('home.empty.default.helper', 'Try another area.')];
      homeBody.innerHTML = '<div class="state-box"><strong>' + escapeHtml(empty[0]) + '</strong><span>' + escapeHtml(empty[1]) + '</span></div>';
      return;
    }

    homeBody.innerHTML = visible.map((item, index) => renderVenueCard(item, index, 'home')).join('');
    bindVenueCards(homeBody, 'home');
  }

  // App: ReportWaitScreen suggestedVenues. With a location the nearest pickup points
  // come first (1.0.3); brand order and name break ties.
  function suggestedReportVenues(eligible) {
    const distance = venueDistanceFn();
    return eligible
      .map((venue) => {
        const miles = distance ? distance(venue) : null;
        return {
          venue: venue,
          distance: typeof miles === 'number' ? miles : Number.POSITIVE_INFINITY,
          brandRank: getBrandRank(venue),
          sortName: normalise(venue.name || venue.brand || ''),
        };
      })
      .sort((a, b) => {
        if (a.distance !== b.distance) return a.distance < b.distance ? -1 : 1;
        const rankDiff = a.brandRank - b.brandRank;
        if (rankDiff !== 0) return rankDiff;
        return a.sortName.localeCompare(b.sortName);
      })
      .slice(0, 20)
      .map((item) => item.venue);
  }

  // App: typed search on Report wait (1.0.3). Only punctuation finds nothing (never every
  // venue). Names that are the query come first, then names starting with it, then names
  // containing it, then other matches; the nearest first inside each group (R037).
  function searchReportVenues(eligible, trimmedQuery) {
    const query = normalise(trimmedQuery);
    const compactQuery = compact(trimmedQuery);
    if (!query && !compactQuery) return [];
    const matches = eligible.filter((venue) => {
      return getVenueSearchText(venue).some((value) => {
        return normalise(value).includes(query) || compact(value).includes(compactQuery);
      });
    });
    const ranked = SR ? SR.rankTypedVenueSearch(matches, trimmedQuery, venueDistanceFn()) : matches;
    return ranked.slice(0, 50);
  }

  function renderSearchVenueRow(venue, eligible) {
    const now = Date.now();
    const iconColor = WC.getVenueWaitIconColor(venue, now, PRED.getEffectiveVenueStatus(venue, now));
    const title = VD.getVenueDisplayName(venue, activeCity, eligible);
    const area = VD.getVenueHomeLocationLabel(venue, eligible, activeCity);
    const coords = userCoords ? venueCoords(venue) : null;
    const miles = coords ? GEO.distanceInMiles(userCoords, coords) : null;
    const distanceHtml = miles !== null
      ? '<span class="venue-result-distance" style="color:' + (GEO.getDistanceTextColor(miles) || '#8FB5D7') + ';">' +
        escapeHtml(GEO.formatDistance(miles, distanceUnit())) + '</span>'
      : '';
    return (
      '<button type="button" class="venue-result" data-venue-id="' + escapeHtml(venue.id) + '">' +
      '<span class="venue-type-icon" style="color:' + iconColor + ';">' +
      prIcon(VD.getVenueTypeIconName(venue.venue_type), 18) +
      '</span>' +
      '<span class="venue-result-text">' +
      '<span class="venue-result-name">' + escapeHtml(title) + '</span>' +
      (area ? '<span class="venue-result-area">' + escapeHtml(area) + '</span>' : '') +
      distanceHtml +
      '</span></button>'
    );
  }

  function renderSearchList() {
    const trimmedQuery = searchInput.value.trim();
    const searchActive = trimmedQuery.length >= 2;
    const eligible = eligibleReportVenues();
    // App: typed results keep their ranking; suggestions are sorted by distance when
    // location is on (ReportWaitScreen visibleVenues).
    const list = searchActive
      ? searchReportVenues(eligible, trimmedQuery)
      : (userCoords ? sortByDistance(suggestedReportVenues(eligible)) : suggestedReportVenues(eligible));
    updateSearchClear();
    const zeroResults = searchActive && list.length === 0;

    if (!searchActive) {
      missingVenueExpanded = false;
      lastMissingVenueQuery = '';
      suggestionVenueName = '';
      suggestionVenueAddress = '';
      suggestionVenuePostcode = '';
      suggestionVenueNote = '';
    } else if (lastMissingVenueQuery !== trimmedQuery) {
      suggestionVenueName = zeroResults ? trimmedQuery : '';
      suggestionVenueAddress = '';
      suggestionVenuePostcode = '';
      suggestionVenueNote = '';
      missingVenueExpanded = false;
      lastMissingVenueQuery = trimmedQuery;
    }

    searchHeading.textContent = searchActive ? t('report.results', 'Search results') : t('report.suggested', 'Suggested pickup points');
    searchHeading.classList.toggle('hidden', zeroResults);
    searchEmpty.classList.toggle('hidden', !zeroResults);

    const rows = list.map((venue) => renderSearchVenueRow(venue, eligible)).join('');
    searchBody.innerHTML = rows || (searchActive ? '' : '<div class="state-box"><strong>' + escapeHtml(t('report.emptyVenues.title', 'No pickup points yet')) + '</strong><span>' +
      escapeHtml(t('report.emptyVenues.text', "{city} is just getting started. Search above to add the pickup point you're at \u2014 it'll show here for other drivers.", { city: cityDisplayName(activeCity) })) + '</span></div>');
    searchBody.querySelectorAll('.venue-result').forEach((row) => {
      row.addEventListener('click', () => openReportWait(row.getAttribute('data-venue-id'), 'home'));
    });

    const missingHtml = searchActive ? renderMissingVenueSectionHtml() : '';
    missingZero.innerHTML = zeroResults ? missingHtml : '';
    missingResults.innerHTML = searchActive && !zeroResults ? missingHtml : '';
    if (zeroResults) bindMissingVenueSection(missingZero);
    if (searchActive && !zeroResults) bindMissingVenueSection(missingResults);
  }

  // The database answers with 1,000 rows at most, so the waits are read page by page, like in the
  // app (lib/publicVenueStatsPaging.ts). All pages or an error: part of a list would show venues
  // with reports as "No recent data". "Today" is the day in the city itself.
  async function fetchStatsRows(city) {
    const pageSize = 1000;
    const maxPages = 30;
    const body = {
      p_city: city,
      p_internal_zones: null,
      p_timezone: (CC && CC.getTimeZoneForCity(city)) || 'Europe/London',
    };
    const rows = [];
    for (let page = 0; page < maxPages; page += 1) {
      const pageRows = await supabasePost(
        '/rpc/get_public_venue_stats_sparse_v2?order=venue_id.asc&limit=' + pageSize + '&offset=' + page * pageSize,
        body
      );
      if (!Array.isArray(pageRows)) {
        throw new Error('Live data request failed');
      }
      rows.push.apply(rows, pageRows);
      if (pageRows.length < pageSize) return rows;
    }
    throw new Error('Live data request failed');
  }

  async function loadCityData(city) {
    const generation = ++cityLoadGeneration;
    cityLoadInFlight = true;
    lastVenueRows = lastStatsRows = null;
    venueStats = [];
    try {
      await loadCityDataNow(city, generation);
    } catch (error) {
      if (generation === cityLoadGeneration) throw error;
    } finally {
      if (generation === cityLoadGeneration) cityLoadInFlight = false;
    }
  }

  async function loadCityDataNow(city, generation) {
    loadError = null;
    homeBody.innerHTML = '<div class="state-box"><strong>' + escapeHtml(t('startup.loading.title', 'Loading PickupRadar')) + '</strong><span>' +
      escapeHtml(t('startup.loading.body', 'Syncing live pickup points…')) + '</span></div>';

    // Faster start (21 Dec 2026): the waits are fetched alongside the pickup points, and
    // after a full first page the remaining pages are fetched together (Chicago has about
    // 5,000 pickup points: 2 round trips instead of 6). Same data, same order.
    const pageSize = 1000;
    const PARALLEL_PAGES = 4;
    const MAX_PAGES = 100;
    lastStatsRefreshAt = Date.now();
    const statsPromise = fetchStatsRows(city);
    // Awaited below; this only stops an early failure being reported twice.
    statsPromise.catch(function () {});

    function fetchVenuePage(offset) {
      return supabaseGet(
        '/venues?select=id,name,area,brand,branch,address,postcode,lat,lng,city,zone,venue_type,admin_edited_at,is_active&city=eq.' +
          encodeURIComponent(city) +
          '&is_active=eq.true&order=id.asc&limit=' +
          pageSize +
          '&offset=' +
          offset,
        VENUE_PAGE_TIMEOUT_MS
      ).then(function (page) {
        if (!Array.isArray(page)) {
          throw new Error('Live data request failed');
        }
        return page;
      });
    }

    const venueRows = [];
    let nextPage = 0;
    let complete = false;
    while (!complete) {
      const batchSize = nextPage === 0 ? 1 : PARALLEL_PAGES;
      if (nextPage + batchSize > MAX_PAGES) {
        throw new Error('Live data request failed');
      }
      const offsets = [];
      for (let i = 0; i < batchSize; i += 1) offsets.push((nextPage + i) * pageSize);
      const requests = offsets.map(function (offset) {
        const request = fetchVenuePage(offset);
        request.catch(function () {}); // a page after the last one may fail unseen
        return request;
      });
      // In order, like the app: once the last page is in, the ones after it (always empty) are not
      // waited for, and one of them failing can't fail a complete list.
      for (const request of requests) {
        const page = await request;
        if (generation !== cityLoadGeneration) return;
        venueRows.push.apply(venueRows, page);
        if (page.length < pageSize) {
          complete = true;
          break;
        }
      }
      nextPage += batchSize;
    }

    const statsRows = await statsPromise;
    if (generation !== cityLoadGeneration) return;

    lastVenueRows = sortVenueRows(venueRows);
    lastStatsRows = statsRows;
    venueStats = buildVenueStats(lastVenueRows, statsRows);
    // Follow the city that is now on screen.
    connectRealtime();

    renderHomeList();
    if (!searchScreen.classList.contains('hidden')) renderSearchList();
  }

  function showScreen(name) {
    onboardingScreen.classList.toggle('hidden', name !== 'onboarding');
    locationIntroScreen.classList.toggle('hidden', name !== 'location-intro');
    homeScreen.classList.toggle('hidden', name !== 'home');
    if (name === 'home') layoutFilterRow();
    cityScreen.classList.toggle('hidden', name !== 'city');
    searchScreen.classList.toggle('hidden', name !== 'search');
    reportWaitScreen.classList.toggle('hidden', name !== 'report-wait');
    practiceScreen.classList.toggle('hidden', name !== 'practice');
    const languageScreenEl = rootFind('[data-screen="language"]');
    if (languageScreenEl) languageScreenEl.classList.toggle('hidden', name !== 'language');
  }

  function previewHistoryState(screen) {
    return {
      prPreview: true,
      prScreen: screen,
      prVenueId: screen === 'report-wait' ? reportVenueId : null,
      prQuery: searchInput.value,
    };
  }

  function pushPreviewScreen(screen) {
    if (applyingHistory) return;
    history.pushState(previewHistoryState(screen), '');
  }

  function rememberSearchQuery() {
    if (applyingHistory) return;
    const state = history.state;
    if (!state || !state.prPreview || state.prScreen !== 'search') return;
    history.replaceState(previewHistoryState('search'), '');
  }

  function clearPreviewHistoryMarker() {
    if (history.state && history.state.prPreview) {
      history.replaceState(null, '');
    }
  }

  function applyPreviewHistory(state) {
    if (onboardingActive) return;
    applyingHistory = true;
    try {
      const screen = state && state.prPreview ? state.prScreen : 'home';
      if (screen === 'search') {
        searchInput.value = state.prQuery || '';
        showScreen('search');
        renderSearchList();
      } else if (screen === 'report-wait' && state.prVenueId) {
        const venue = venueStats.find(function (item) {
          return item.id === state.prVenueId;
        });
        if (venue) {
          previousScreen = 'home';
          reportVenueId = venue.id;
          currentReportVenue = venue;
          resetReportFormState();
          renderReportWaitContent(venue, true);
          showScreen('report-wait');
        } else {
          showScreen('home');
        }
      } else if (screen === 'city') {
        showScreen('city');
        renderCityList();
      } else if (screen === 'language') {
        languageFullList = false;
        showScreen('language');
        renderLanguageList();
      } else {
        searchInput.value = '';
        showScreen('home');
      }
    } finally {
      applyingHistory = false;
    }
  }

  function previewBack() {
    if (history.state && history.state.prPreview) {
      history.back();
      return;
    }
    applyPreviewHistory(null);
  }

  function openReportWaitSearch() {
    searchReturnScreen = 'home';
    searchInput.value = '';
    showScreen('search');
    renderSearchList();
    pushPreviewScreen('search');
    searchInput.focus();
  }

  function resetPreviewHome() {
    clearPreviewHistoryMarker();
    showScreen('home');
    previousScreen = 'home';
    searchReturnScreen = 'home';
    reportVenueId = null;
    currentReportVenue = null;
    resetReportFormState();
    missingVenueExpanded = false;
    suggestionVenueName = '';
    suggestionVenueAddress = '';
    suggestionVenuePostcode = '';
    suggestionVenueNote = '';
    lastMissingVenueQuery = '';
    searchInput.value = '';
    citySearchInput.value = '';
    searchHeading.textContent = t('report.suggested', 'Suggested pickup points');
    searchHeading.classList.remove('hidden');
    selectedFilter = 'All';
    rootFindAll('.filter-chip').forEach((chip) => {
      const active = chip.getAttribute('data-filter') === 'All';
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    closeHelpSheet();
    closeDownloadModal();
    closeInfoModal();
    closeSupportModal();
    rootFindAll('.app-scroll').forEach((el) => {
      el.scrollTop = 0;
    });
  }

  function updateCityPill() {
    const name = cityPillBtn.querySelector('[data-city-name]');
    if (name) name.textContent = activeCity;
  }

  // App: CitySelectorScreen in public mode, rows from lib/liveCitySelection.ts
  // buildPublicCityBrowseView (live city, Coming next, then Coming soon).
  function cityDisplayName(city) {
    return CC ? CC.getCityDisplayName(city) : city;
  }

  function renderCityRow(row, nearestLiveCity) {
    const city = row.city;
    const disabled = row.status !== 'live';
    const selected = !disabled && city === activeCity;
    const isPhysicalCity = Boolean(userCoords && !disabled && nearestLiveCity && city === nearestLiveCity);
    const distanceLabel = userCoords && !isPhysicalCity && GEO ? GEO.formatCityDistance(userCoords, city, venueStats) : null;
    const statusLabel = disabled
      ? (row.status === 'comingNext' ? t('city.comingNext', 'Coming next') : t('common.comingSoon', 'Coming soon'))
      : selected ? t('city.viewing', 'Viewing') : t('city.view', 'View');
    const statusClass = 'city-row-status' +
      (selected ? ' viewing' : '') +
      (disabled ? ' disabled' : '') +
      (row.status === 'comingNext' ? ' next' : '');
    return (
      '<button type="button" class="city-row' + (selected ? ' selected' : '') + (disabled ? ' notify' : '') + '" data-city="' + escapeHtml(city) + '" data-city-status="' + row.status + '">' +
      '<span class="city-row-main">' +
      '<span class="city-row-name">' + escapeHtml(cityDisplayName(city)) + '</span>' +
      (isPhysicalCity ? '<span class="city-row-meta">' + escapeHtml(t('city.currentArea', "You're here")) + '</span>' : '') +
      (disabled ? '<span class="city-row-notify">' + escapeHtml(t('cityAlert.notifyLine', 'Notify me when live')) + '</span>' : '') +
      '</span>' +
      '<span class="city-row-right">' +
      (distanceLabel ? '<span class="city-row-distance">' + escapeHtml(distanceLabel) + '</span>' : '') +
      '<span class="' + statusClass + '">' + escapeHtml(statusLabel) + '</span>' +
      '</span>' +
      '</button>'
    );
  }

  // Website city alerts (city-alert.js): the same Notify me / Request your city sheet as the app,
  // in the visitor's language. Falls back to the old "get the app" message if it can't load.
  function openCityAlert(trigger, mode, city) {
    const CA = window.PRCityAlert;
    if (CA && CA.available) {
      CA.open({
        mode: mode,
        city: mode === 'notify' ? cityDisplayName(city) : '',
        country: mode === 'notify' && CC && CC.getCountryCodeForCity ? CC.getCountryCodeForCity(city) : null,
        region: null,
        lang: languageCode,
        trigger: trigger,
      });
      return;
    }
    if (mode === 'notify') openDownloadModal(trigger, 'getApp.cityAlert', { city: cityDisplayName(city) });
    else openDownloadModal(trigger, 'getApp.cityRequest');
  }

  function bindCityRows() {
    cityListBody.querySelectorAll('.city-row').forEach((row) => {
      row.addEventListener('click', () => {
        const city = row.getAttribute('data-city');
        if (row.getAttribute('data-city-status') !== 'live') {
          // App: "Notify me when live" opens the launch alert sheet. On the website it points to the app.
          openCityAlert(row, 'notify', city || '');
          return;
        }
        if (!city || city === activeCity) {
          previewBack();
          return;
        }
        activeCity = city;
        refreshCityWording();
        saveSelectedCity(activeCity);
        updateCityPill();
        updateFirstTab();
        citySearchInput.value = '';
        searchInput.value = '';
        previewBack();
        loadCityData(activeCity).catch((error) => {
          console.error(error);
          loadError = "Live data isn't available right now.";
          renderHomeList();
        });
      });
    });
    const request = cityListBody.querySelector('[data-city-request]');
    if (request) {
      request.addEventListener('click', () => openCityAlert(request, 'request', ''));
    }
  }

  // The browser's time zone stands in for the phone's (App: deviceTimeZone).
  function deviceTimeZone() {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
    } catch (error) {
      return null;
    }
  }

  // App: nearestCity (App.tsx) - the nearest live city within NEAREST_CITY_MAX_MILES.
  function nearestLiveCityName() {
    if (!userCoords || !GEO) return null;
    // The website cannot detect the visitor's country, so like the app without a
    // detected country it uses every live city (still limited to NEAREST_CITY_MAX_MILES).
    // pickupradar.co.uk only suggests UK cities.
    const pool = SITE.nearestCountry
      ? liveCities.filter((city) => !CC || CC.getCountryForCity(city) === SITE.nearestCountry)
      : liveCities.slice();
    const nearest = GEO.findNearestCity(userCoords, pool, venueStats);
    return nearest && nearest.distance <= NEAREST_CITY_MAX_MILES ? nearest.city : null;
  }

  function renderCityList() {
    const query = citySearchInput.value.trim();
    let rows;
    if (LCS) {
      const view = LCS.buildPublicCityBrowseView({
        liveAreas: liveCities,
        activeCity: activeCity,
        userCoords: userCoords,
        venues: venueStats,
        // Each site shows its own country's city list.
        gpsCountryIso: SITE.gpsCountryIso,
        query: query,
      });
      rows = view.rows;
    } else {
      rows = liveCities
        .filter((city) => !query || city.toLowerCase().includes(query.toLowerCase()))
        .map((city) => ({ city: city, status: 'live' }));
    }
    const nearestLiveCity = nearestLiveCityName();
    const rowsHtml = rows.length
      ? '<div class="city-list">' + rows.map((row) => renderCityRow(row, nearestLiveCity)).join('') + '</div>'
      : '';
    cityListBody.innerHTML =
      rowsHtml +
      '<button type="button" class="city-request-row" data-city-request>' + escapeHtml(t('cityAlert.requestRow', "Can't find your city? Request it")) + '</button>';
    bindCityRows();
  }

  // ---- Location (browser), like the app's Home "Nearby" ----
  // App: home.location.* (English says "browser settings" instead of the phone's Settings).
  function locationMessage(status) {
    if (status === 'finding') return t('home.location.finding', 'Finding your location…');
    if (status === 'denied') return webText('location.deniedBrowser');
    if (status === 'error') return t('home.location.error', 'Location is unavailable right now. Try again later, or choose a city to browse PickupRadar.');
    return '';
  }

  // App: HomeScreen firstTabLabel. "Nearby" unless location is on and the city
  // being viewed is not the one you are in, then "All".
  // ---- Home tabs in every language (app: components/useAdaptiveRow.tsx with
  // lib/adaptiveRowLayout.ts, R063 in 1.0.3) ----
  // Labels that fit keep equal buttons. Otherwise long labels borrow width from short ones,
  // then text goes down to 90%, then labels with spaces wrap between words, then two rows
  // of two. A word is never split. Widths come from measuring the real text here.
  function measureTextWidth(text, font) {
    if (!measureCanvas) measureCanvas = document.createElement('canvas');
    const ctx = measureCanvas.getContext && measureCanvas.getContext('2d');
    if (!ctx) return null;
    ctx.font = font;
    const width = ctx.measureText(text).width;
    return Number.isFinite(width) ? width : null;
  }

  function layoutFilterRow() {
    const row = rootFind('.filter-row');
    if (!row || !ARL) return;
    const chips = Array.prototype.slice.call(row.querySelectorAll('.filter-chip'));
    const labelEls = chips.map((chip) => chip.lastElementChild);
    // Back to the equal layout first, so a hidden or changed row never keeps old widths.
    row.style.flexWrap = '';
    row.style.rowGap = '';
    chips.forEach((chip, index) => {
      chip.style.flex = '';
      chip.style.width = '';
      chip.style.justifyContent = '';
      labelEls[index].style.fontSize = '';
      labelEls[index].style.whiteSpace = '';
    });
    const available = row.clientWidth;
    if (!available || labelEls.some((el) => !el)) return;
    const style = window.getComputedStyle(labelEls[0]);
    const baseSize = parseFloat(style.fontSize) || 12;
    const font = (style.fontStyle || 'normal') + ' ' + (style.fontWeight || '700') + ' ' + baseSize + 'px ' + style.fontFamily;
    const measure = (text) => measureTextWidth(text, font);
    const spaceWith = measure('a a');
    const spaceWithout = measure('aa');
    if (spaceWith === null || spaceWithout === null) return;
    const labels = labelEls.map((el) => {
      const text = (el.textContent || '').trim();
      const words = text.split(/\s+/).filter(Boolean);
      return {
        full: measure(text) || 0,
        words: words.length > 1 ? words.map((word) => measure(word) || 0) : [measure(text) || 0],
      };
    });
    const plan = ARL.planAdaptiveRow({
      available: available,
      gap: 6,
      chipExtra: 10, // padding 4 x 2 + border 1 x 2, as in the app
      gridColumns: 2,
      minItemWidth: 48,
      spaceWidth: Math.max(0, spaceWith - spaceWithout),
      labels: labels,
    });
    if (plan.mode === 'grid') {
      row.style.flexWrap = 'wrap';
      row.style.rowGap = '6px';
    }
    chips.forEach((chip, index) => {
      const width = plan.widths ? plan.widths[index] : null;
      if (typeof width === 'number' && Number.isFinite(width) && width > 0) {
        chip.style.flex = '0 0 ' + width + 'px';
        chip.style.width = width + 'px';
      }
      if (plan.anyTwoLines) chip.style.justifyContent = 'flex-start';
      const label = labelEls[index];
      if (plan.scale !== 1) label.style.fontSize = (baseSize * plan.scale) + 'px';
      // One line unless the plan wraps this label between its words.
      label.style.whiteSpace = (plan.lines[index] || 1) > 1 ? 'normal' : 'nowrap';
    });
  }
  window.addEventListener('resize', layoutFilterRow);

  function updateFirstTab() {
    const label = rootFind('[data-first-tab-label]');
    const icon = rootFind('[data-first-tab-icon]');
    const showAll = Boolean(userCoords) && nearestLiveCityName() !== activeCity;
    if (label) label.textContent = showAll ? t('home.tab.all', 'All') : t('home.tab.nearby', 'Nearby');
    if (icon) icon.innerHTML = prIcon(showAll ? 'list' : 'location', 16);
    const useButton = rootFind('[data-use-location]');
    if (useButton) {
      // Ask only after a tap: offered until location is on, or the browser has blocked it.
      const offer = HAS_LOCATION_LOGIC && (locationStatus === 'idle' || locationStatus === 'error');
      useButton.classList.toggle('hidden', !offer);
      const useLabel = useButton.querySelector('[data-use-location-label]');
      if (useLabel) {
        const labelId = locationStatus === 'error' ? 'location.retryButton' : 'location.useButton';
        useLabel.textContent = webText(labelId);
        markWebLanguage(useLabel, labelId);
      }
    }
    const line = rootFind('[data-location-line]');
    if (line) {
      const text = locationMessage(locationStatus);
      line.textContent = text;
      if (locationStatus === 'denied') markWebLanguage(line, 'location.deniedBrowser');
      else {
        line.removeAttribute('lang');
        line.removeAttribute('dir');
      }
      line.classList.toggle('hidden', !text);
      line.classList.toggle('warning', locationStatus === 'denied' || locationStatus === 'error');
    }
    // The tab labels may have changed (language, or Nearby/All).
    layoutFilterRow();
  }

  function refreshForLocation() {
    updateFirstTab();
    if (!venueStats.length) return;
    renderHomeList();
    if (!searchScreen.classList.contains('hidden')) renderSearchList();
    if (!cityScreen.classList.contains('hidden')) renderCityList();
  }

  function requestLocation(whenRefused) {
    if (!HAS_LOCATION_LOGIC || locationStatus === 'finding' || locationStatus === 'granted') return;
    if (locationStatus === 'error') locationStatus = 'idle';
    locationStatus = 'finding';
    updateFirstTab();
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position && position.coords ? position.coords.latitude : NaN;
        const lng = position && position.coords ? position.coords.longitude : NaN;
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          locationStatus = 'error';
          refreshForLocation();
          return;
        }
        userCoords = { lat: lat, lng: lng };
        locationStatus = 'granted';
        refreshForLocation();
      },
      (error) => {
        userCoords = null;
        locationStatus = error && error.code === 1 ? 'denied' : 'error';
        refreshForLocation();
        if (typeof whenRefused === 'function') whenRefused();
      },
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 }
    );
  }

  // App: a tap on the location line opens the phone's location settings. A website is not
  // allowed to open the browser's settings, so: ask again where the browser still may, and
  // otherwise show where the visitor can switch it on.
  function locationPermission() {
    if (!navigator.permissions || !navigator.permissions.query) return Promise.resolve('');
    return navigator.permissions.query({ name: 'geolocation' }).then((result) => (result ? result.state : ''), () => '');
  }

  function locationPermissionChanged(state) {
    if (state === 'granted') {
      closeLocationSheet();
      requestLocation();
    } else if (state === 'prompt' && locationStatus === 'denied') {
      closeLocationSheet();
      locationStatus = 'idle';
      refreshForLocation();
    }
  }

  // Changed in the browser's settings while the page is open: carry on without a reload.
  function watchLocationPermission() {
    if (!HAS_LOCATION_LOGIC || !navigator.permissions || !navigator.permissions.query) return;
    navigator.permissions.query({ name: 'geolocation' }).then((result) => {
      if (result) result.onchange = () => locationPermissionChanged(result.state);
    }).catch(() => {});
    document.addEventListener('visibilitychange', () => {
      if (document.hidden || locationStatus !== 'denied') return;
      locationPermission().then((state) => { if (state === 'granted') locationPermissionChanged(state); });
    });
  }

  // The button in the address bar that opens this site's settings: two sliders in Chrome, a padlock
  // in Edge, Firefox and Samsung Internet. Safari, iPhone browsers and browsers inside other apps
  // keep it elsewhere, so there only the text is shown.
  function locationSpotIcon() {
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod|FBAN|FBAV|Instagram|BytedanceWebview|musical_ly|TikTok|; wv\)|Electron/i.test(ua)) return '';
    if (/Edg|Firefox|SamsungBrowser/.test(ua)) return '<path fill="none" stroke="currentColor" stroke-width="2" d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5"/><rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor"/>';
    if (/Chrome\//.test(ua)) return '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7.5h8M18.5 7.5H20M4 16.5h1.5M12 16.5h8"/><circle cx="15.2" cy="7.5" r="2.8"/><circle cx="8.8" cy="16.5" r="2.8"/></g>';
    return '';
  }

  function openLocationSheet() {
    const sheet = rootFind('[data-location-sheet]');
    const icon = locationSpotIcon();
    rootFind('[data-location-where]').classList.toggle('hidden', !icon);
    rootFind('[data-location-spot]').innerHTML = icon ? '<svg viewBox="0 0 24 24" width="20" height="20">' + icon + '</svg>' : '';
    rootFind('[data-location-host]').textContent = location.hostname.replace(/^www\./, '');
    renderLocationSheet();
    if (!sheet.classList.contains('hidden')) return;
    sheet.classList.remove('hidden');
    beginDialog(sheet, rootFind('[data-location-line]'));
  }

  function renderLocationSheet() {
    const text = rootFind('[data-location-text]');
    text.textContent = webText('location.deniedBrowser');
    markWebLanguage(text, 'location.deniedBrowser');
    const label = rootFind('[data-location-retry-label]');
    label.textContent = webText('location.retryButton');
    markWebLanguage(label, 'location.retryButton');
  }

  function closeLocationSheet() {
    const sheet = rootFind('[data-location-sheet]');
    if (sheet.classList.contains('hidden')) return;
    sheet.classList.add('hidden');
    if (activeDialog === sheet) restoreDialogFocus();
  }

  function askLocationAgain() {
    if (locationStatus === 'finding' || locationStatus === 'granted') return;
    locationPermission().then((state) => {
      if (state === 'denied') {
        if (locationStatus !== 'denied') { locationStatus = 'denied'; refreshForLocation(); }
        openLocationSheet();
        // Pressed again without a change: point at the place once more.
        const where = rootFind('[data-location-where]');
        where.classList.remove('again');
        void where.offsetWidth;
        where.classList.add('again');
        return;
      }
      closeLocationSheet();
      const asked = Date.now();
      requestLocation(() => {
        // No question was shown (blocked in the phone's settings, or an older browser).
        if (locationStatus === 'denied' && Date.now() - asked < 700) openLocationSheet();
      });
    });
  }

  function setupLocation() {
    if (!HAS_LOCATION_LOGIC) return;
    // Already allowed earlier: use it straight away without a prompt.
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        if (!result) return;
        if (result.state === 'granted') requestLocation();
      }).catch(() => {});
    }
    // Otherwise the browser only asks after the visitor taps "Use my location".
    updateFirstTab();
  }

  function renderMissingVenueSectionHtml() {
    const canSubmit = suggestionVenueName.trim().length >= 2;

    if (!missingVenueExpanded) {
      return (
        '<div class="missing-venue-card">' +
        '<p class="missing-venue-title">' + escapeHtml(t('missing.title', "Can't find it?")) + '</p>' +
        '<button type="button" class="missing-venue-btn" data-missing-open>' + escapeHtml(t('missing.button', 'Suggest pickup point')) + '</button>' +
        '</div>'
      );
    }

    return (
      '<div class="missing-venue-card">' +
      '<p class="missing-venue-title">' + escapeHtml(t('missing.title', "Can't find it?")) + '</p>' +
      '<div class="missing-venue-form">' +
      '<p class="missing-venue-reward">' + isolateRpAmounts(escapeHtml(t('missing.rewardHint', 'Approved pickup point suggestions earn +20 RP.'))) + '</p>' +
      // App: the Google place search comes first, then "Or enter manually". On the website
      // it only opens "Get the app" (no Google search from the website).
      '<input type="text" class="missing-venue-input missing-venue-place" data-suggestion-place readonly dir="auto" placeholder="' +
      escapeHtml(cityText('report.search.placeholder', 'Name, area or postcode')) + '" aria-label="' +
      escapeHtml(cityText('report.search.placeholder', 'Name, area or postcode')) + '" aria-haspopup="dialog" autocomplete="off" data-lpignore="true" />' +
      '<p class="missing-venue-manual-heading">' + escapeHtml(t('missing.manualHeading', 'Or enter manually')) + '</p>' +
      '<input type="text" class="missing-venue-input" data-suggestion-name dir="auto" placeholder="' + escapeHtml(t('missing.name', 'Venue name')) + '" aria-label="' + escapeHtml(t('missing.name', 'Venue name')) + '" value="' +
      escapeHtml(suggestionVenueName) +
      '" autocomplete="off" autocapitalize="off" spellcheck="false" data-lpignore="true" />' +
      '<input type="text" class="missing-venue-input" data-suggestion-address dir="auto" placeholder="' + escapeHtml(t('missing.address', 'Address or area')) + '" aria-label="' + escapeHtml(t('missing.address', 'Address or area')) + '" value="' +
      escapeHtml(suggestionVenueAddress) +
      '" autocomplete="off" autocapitalize="off" spellcheck="false" data-lpignore="true" />' +
      '<input type="text" class="missing-venue-input" data-suggestion-postcode dir="ltr" placeholder="' + escapeHtml(cityText('missing.postcode', 'Postcode')) + '" aria-label="' + escapeHtml(cityText('missing.postcode', 'Postcode')) + '" value="' +
      escapeHtml(suggestionVenuePostcode) +
      '" autocomplete="off" autocapitalize="characters" spellcheck="false" data-lpignore="true" />' +
      '<textarea class="missing-venue-input missing-venue-note" data-suggestion-note dir="auto" placeholder="' + escapeHtml(t('missing.note', 'Note (optional)')) + '" aria-label="' + escapeHtml(t('missing.note', 'Note (optional)')) + '" rows="3">' +
      escapeHtml(suggestionVenueNote) +
      '</textarea>' +
      '<button type="button" class="missing-venue-btn' +
      (canSubmit ? '' : ' disabled') +
      '" data-missing-submit' +
      (canSubmit ? '' : ' disabled') +
      '>' + escapeHtml(t('missing.submit', 'Submit suggestion')) + '</button>' +
      '</div>' +
      '</div>'
    );
  }

  function updateMissingVenueSubmitState(container) {
    const submitBtn = container.querySelector('[data-missing-submit]');
    if (!submitBtn) return;
    const canSubmit = suggestionVenueName.trim().length >= 2;
    submitBtn.disabled = !canSubmit;
    submitBtn.classList.toggle('disabled', !canSubmit);
  }

  function bindMissingVenueSection(container) {
    const openBtn = container.querySelector('[data-missing-open]');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        missingVenueExpanded = true;
        renderSearchList();
        const scroller = searchScreen.querySelector('.report-search-scroll');
        const form = searchScreen.querySelector('.missing-venue-form');
        if (scroller && form) scrollPreviewToShow(scroller, form);
        const first = searchScreen.querySelector('[data-suggestion-name]');
        if (first) first.focus({ preventScroll: true });
      });
      return;
    }

    const placeInput = container.querySelector('[data-suggestion-place]');
    if (placeInput) {
      placeInput.addEventListener('click', () => openDownloadModal(placeInput));
      placeInput.addEventListener('keydown', (event) => {
        if (event.key === 'Tab' || event.key === 'Shift' || event.key === 'Escape') return;
        event.preventDefault();
        openDownloadModal(placeInput);
      });
    }

    const nameInput = container.querySelector('[data-suggestion-name]');
    const addressInput = container.querySelector('[data-suggestion-address]');
    const postcodeInput = container.querySelector('[data-suggestion-postcode]');
    const noteInput = container.querySelector('[data-suggestion-note]');
    const submitBtn = container.querySelector('[data-missing-submit]');

    if (nameInput) {
      nameInput.addEventListener('input', () => {
        suggestionVenueName = nameInput.value;
        updateMissingVenueSubmitState(container);
      });
    }
    if (addressInput) {
      addressInput.addEventListener('input', () => {
        suggestionVenueAddress = addressInput.value;
      });
    }
    if (postcodeInput) {
      postcodeInput.addEventListener('input', () => {
        suggestionVenuePostcode = postcodeInput.value;
      });
    }
    if (noteInput) {
      noteInput.addEventListener('input', () => {
        suggestionVenueNote = noteInput.value;
      });
    }
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        if (suggestionVenueName.trim().length < 2) return;
        openDownloadModal();
      });
    }
  }

  function openCityPicker() {
    citySearchInput.value = '';
    renderCityList();
    showScreen('city');
    pushPreviewScreen('city');
    citySearchInput.focus();
  }

  function resetReportFormState() {
    reportFormState = {
      waitBucket: null,
      platform: '',
      orderMadeWhenDriverArrives: false,
      problemExpanded: false,
      selectedProblemAction: null,
      issueExpanded: false,
      selectedIssueType: null,
      issueNote: '',
    };
  }

  function waitColorWithAlpha(hex, alphaByte) {
    const normalized = String(hex || '').trim();
    if (!/^#[0-9A-Fa-f]{6}$/.test(normalized)) return normalized;
    const alpha = Math.max(0, Math.min(255, alphaByte)).toString(16).padStart(2, '0');
    return normalized + alpha;
  }

  function clearProblemSelection() {
    reportFormState.selectedProblemAction = null;
    reportFormState.issueExpanded = false;
    reportFormState.selectedIssueType = null;
    reportFormState.issueNote = '';
  }

  function renderIssuePanelHtml() {
    if (!reportFormState.issueExpanded) return '';
    const chips = ISSUE_OPTIONS.map(function (issue) {
      const active = reportFormState.selectedIssueType === issue.key;
      return (
        '<button type="button" class="issue-chip' +
        (active ? ' active' : '') +
        '" data-issue-type="' +
        escapeHtml(issue.key) +
        '">' +
        escapeHtml(t('issue.' + issue.key, issue.label)) +
        '</button>'
      );
    }).join('');
    const note = reportFormState.selectedIssueType === 'other'
      ? '<textarea class="issue-input" data-issue-note dir="auto" maxlength="500" placeholder="' + escapeHtml(t('missing.note', 'Note (optional)')) + '" rows="3">' +
        escapeHtml(reportFormState.issueNote) +
        '</textarea>'
      : '';
    return (
      '<div class="issue-compact-card">' +
      '<p class="issue-compact-title">' + escapeHtml(t('problem.whatsWrong', "What's wrong with this venue?")) + '</p>' +
      '<div class="issue-chip-wrap">' + chips + '</div>' +
      note +
      '</div>'
    );
  }

  function buildReportWaitHtml(venue) {
    const now = Date.now();
    const title = VD.getVenueDisplayName(venue, activeCity, venueStats);
    const details = VD.getVenueOpenedLocationDetails(venue, activeCity);
    const iconColor = WC.getVenueWaitIconColor(venue, now, PRED.getEffectiveVenueStatus(venue, now));
    const locationHtml = [
      { text: details.area, className: 'selected-venue-area' },
      { text: details.street, className: 'selected-venue-address' },
      { text: details.postcode, className: 'selected-venue-postcode' },
    ]
      .filter(function (line) { return line.text; })
      .map(function (line) {
        return '<p class="' + line.className + '">' + escapeHtml(line.text) + '</p>';
      })
      .join('');
    let warnings = '';
    // App: ReportWaitScreen shows the arrival badge before the closed and tablet/server badges.
    if (venue.madeWhenDriverArrivesBadge) {
      warnings += '<span class="selected-venue-warning">' + escapeHtml(t('report.orderStartsOnArrival.title', 'Order starts after arrival')) + '</span>';
    }
    if (venue.closedWarning) {
      warnings += '<span class="selected-venue-warning">' + escapeHtml(t('report.badge.closedRecently', 'Reported closed recently')) + '</span>';
    }
    if (venue.systemDownWarning) {
      warnings += '<span class="selected-venue-warning">' + escapeHtml(t('report.badge.systemIssue', 'Tablet/server issue reported')) + '</span>';
    }

    const live = WC.isLocallyLiveWait(venue, now);
    let currentWaitHtml = '';
    if (live) {
      const tint = WC.getHomeVenueCardWaitTint(venue, now);
      const bucket = WC.getWaitBucketFromMinutes(venue.currentWaitMinutes);
      const pill = WC.WAIT_BUCKET_COLORS[bucket];
      const count = venue.reports2hCount || 0;
      const currentWait = t('report.currentWait', 'Current wait');
      const label = count > 0
        ? currentWait + ' \u00B7 ' + t(count === 1 ? 'report.liveReportCount.one' : 'report.liveReportCount.other',
          count === 1 ? '{count} report' : '{count} reports', { count: count })
        : currentWait;
      const cardStyle = tint
        ? 'background:' + tint.backgroundColor + ';border-color:' + tint.borderColor + ';'
        : '';
      currentWaitHtml =
        '<div class="details-gap"></div>' +
        '<div class="current-wait-card" style="' + cardStyle + '">' +
        '<div class="current-wait-row"><span class="current-wait-label">' + escapeHtml(label) + '</span>' +
        '<span class="current-wait-pill" dir="ltr" style="background:' + pill.backgroundColor + ';color:' + pill.color + ';">' +
        escapeHtml(waitRangeLabel(venue.currentWaitMinutes)) +
        '</span></div></div>';
    } else {
      // No recent report: show the same estimate the Home card shows (Likely fast or Likely slow),
      // labelled Estimate. Venues without an estimate say No recent wait, as on Home.
      // A recent closed or tablet/server report comes first: no estimate is shown with it,
      // so an estimate never suggests the venue is working normally.
      const warned = venue.closedWarning || venue.systemDownWarning;
      const status = warned ? null : effectiveStatus(venue);
      const estimatePill = status === 'fast' ? WC.LIKELY_FAST_WAIT_PILL : status === 'slow' ? WC.LIKELY_SLOW_WAIT_PILL : null;
      currentWaitHtml =
        '<div class="details-gap"></div>' +
        '<div class="current-wait-card current-wait-estimate">' +
        (estimatePill
          ? '<div class="current-wait-row"><span class="current-wait-label">' + escapeHtml(t('onboarding.slide2.estimateLabel', 'Estimate')) + '</span>' +
            '<span class="current-wait-pill" style="background:' + estimatePill.backgroundColor + ';color:' + estimatePill.color + ';">' +
            escapeHtml(status === 'fast' ? t('home.likelyFast', 'Likely fast') : t('home.likelySlow', 'Likely slow')) +
            '</span></div>'
          : '<div class="current-wait-row"><span class="current-wait-label current-wait-none">' + escapeHtml(t('home.noRecentWait', 'No recent wait')) + '</span></div>') +
        '</div>';
    }

    const waitTiles = WAIT_BUCKETS.map(function (bucket) {
      const colors = WC.WAIT_BUCKET_COLORS[bucket];
      const active = reportFormState.waitBucket === bucket;
      const style = active
        ? 'background:' + colors.backgroundColor + ';border-color:' + colors.borderColor + ';color:' + colors.color + ';'
        : 'background:' + waitColorWithAlpha(colors.backgroundColor, 0x26) + ';border-color:' + waitColorWithAlpha(colors.borderColor, 0x80) + ';color:' + waitColorWithAlpha(colors.backgroundColor, 0xd0) + ';';
      return (
        '<button type="button" class="wait-tile' + (active ? ' active' : '') + '" dir="ltr" data-wait-bucket="' + escapeHtml(bucket) + '" style="' + style + '">' +
        escapeHtml(WAIT_BUCKET_LABELS[bucket]) +
        '</button>'
      );
    }).join('');

    const platformChips = platformsForCity(activeCity).map(function (platform) {
      const active = reportFormState.platform === platform;
      return (
        '<button type="button" class="platform-chip' + (active ? ' active' : '') + '" data-platform="' + escapeHtml(platform) + '" style="' +
        getPlatformChipStyle(platform, active) + '">' + escapeHtml(platform) + '</button>'
      );
    }).join('');

    const arrivalOn = reportFormState.orderMadeWhenDriverArrives;
    const problemOpen = reportFormState.problemExpanded;
    const closedActive = reportFormState.selectedProblemAction === 'closed';
    const downActive = reportFormState.selectedProblemAction === 'system_down';
    const otherActive = reportFormState.selectedProblemAction === 'other';

    return (
      '<div class="details-heading">' +
      '<h2 class="report-wait-title">' + escapeHtml(t('report.title', 'Report wait')) + '</h2>' +
      '<div class="details-actions">' +
      '<button type="button" class="icon-action" data-save-venue aria-label="' + escapeHtml(t('venue.save', 'Save pickup point')) + '">' + prIcon('bookmark-outline', 20) + '</button>' +
      '<button type="button" class="icon-action" data-share-venue aria-label="' + escapeHtml(t('venue.share', 'Share pickup point')) + '">' + prIcon('share', 20) + '</button>' +
      '</div></div>' +
      '<div class="selected-venue-card">' +
      '<div class="selected-venue-identity">' +
      '<span class="venue-type-icon selected-venue-icon" style="color:' + iconColor + ';">' +
      prIcon(VD.getVenueTypeIconName(venue.venue_type), 18) +
      '</span>' +
      '<div class="selected-venue-text">' +
      '<p class="selected-venue-name">' + escapeHtml(title) + '</p>' +
      locationHtml +
      warnings +
      '</div></div>' +
      '<button type="button" class="change-pill" data-report-change>' + escapeHtml(t('report.change', 'Change')) + '</button>' +
      '</div>' +
      currentWaitHtml +
      '<div class="details-gap"></div>' +
      '<div class="section-heading">' + prIcon('clock', 18) + '<span>' + escapeHtml(t('report.waitTime', 'Wait time (minutes)')) + '</span></div>' +
      '<div class="wait-grid" role="radiogroup" aria-label="' + escapeHtml(t('report.waitTime', 'Wait time (minutes)')) + '">' + waitTiles + '</div>' +
      '<div class="details-gap"></div>' +
      '<div class="section-heading">' + prIcon('phone', 18) + '<span>' + escapeHtml(t('report.deliveryApp', 'Delivery app (optional)')) + '</span></div>' +
      '<div class="platform-row">' + platformChips + '</div>' +
      '<div class="details-gap"></div>' +
      '<button type="button" class="toggle-row' + (arrivalOn ? ' on' : '') + '" data-order-made-toggle aria-pressed="' + (arrivalOn ? 'true' : 'false') + '">' +
      '<span class="toggle-copy">' +
      '<span class="toggle-title-row"><span style="color:#8FB5D7;">' + prIcon(VD.getVenueTypeIconName(venue.venue_type), 18) + '</span><span>' + escapeHtml(t('report.orderStartsOnArrival.title', 'Order starts after arrival')) + '</span></span>' +
      '<span class="toggle-subtitle">' + escapeHtml(t('report.orderStartsOnArrival.subtitle', 'Staff start preparing the order when you arrive.')) + '</span>' +
      '</span>' +
      '<span class="switch" aria-hidden="true"><span class="switch-track"><span class="switch-thumb"></span></span></span>' +
      '</button>' +
      '<div class="details-gap"></div>' +
      '<button type="button" class="problem-toggle" data-problem-toggle>' +
      '<span class="problem-toggle-title"><span style="color:#E7A85B;">' + prIcon('warning', 18) + '</span><span>' + escapeHtml(t('problem.report', 'Report a problem')) + '</span></span>' +
      '<span style="color:#8FB5D7;">' + prIcon(problemOpen ? 'chevron-up' : 'chevron', 18) + '</span>' +
      '</button>' +
      (problemOpen
        ? '<div class="problem-panel">' +
          '<button type="button" class="problem-action' + (closedActive ? ' active' : '') + '" data-problem-action="closed"><span style="color:#FF8B91;">' + prIcon('close-circle', 15) + '</span><span>' + escapeHtml(t('problem.closedNow', 'Closed now')) + '</span></button>' +
          '<button type="button" class="problem-action' + (downActive ? ' active' : '') + '" data-problem-action="system_down"><span style="color:#E7A85B;">' + prIcon('cloud', 15) + '</span><span>' + escapeHtml(t('problem.notReceiving', 'Not receiving orders')) + '</span></button>' +
          '<button type="button" class="problem-action' + (otherActive ? ' active' : '') + '" data-problem-action="other">' + escapeHtml(t('problem.otherIssue', 'Other issue')) + '</button>' +
          renderIssuePanelHtml() +
          '</div>'
        : '')
    );
  }

  // Keep keyboard focus on the same control after the form is re-rendered.
  const REPORT_FOCUS_ATTRS = ['data-problem-toggle', 'data-problem-action', 'data-issue-type', 'data-wait-bucket', 'data-platform', 'data-order-made-toggle', 'data-report-change'];

  function focusedReportControlSelector() {
    const el = document.activeElement;
    if (!el || !reportBody.contains(el)) return null;
    for (const attr of REPORT_FOCUS_ATTRS) {
      if (el.hasAttribute(attr)) {
        const value = el.getAttribute(attr);
        return value ? '[' + attr + '="' + value.replace(/"/g, '') + '"]' : '[' + attr + ']';
      }
    }
    return null;
  }

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  // Scroll a preview list to its end (app: scrollToEnd after the problem options open).
  function scrollPreviewToEnd(container) {
    requestAnimationFrame(() => {
      container.scrollTo({ top: container.scrollHeight, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  // Scroll inside the phone only (never the page) so el is fully visible.
  function scrollPreviewToShow(container, el) {
    requestAnimationFrame(() => {
      const box = container.getBoundingClientRect();
      const target = el.getBoundingClientRect();
      const scale = container.offsetHeight ? box.height / container.offsetHeight : 1;
      const overflow = (target.bottom - box.bottom) / (scale || 1) + 12;
      if (overflow > 0) {
        container.scrollBy({ top: overflow, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    });
  }

  function renderReportWaitContent(venue, resetScroll, scrollToEnd) {
    const scrollTop = reportBody.scrollTop;
    const focusSelector = focusedReportControlSelector();
    reportBody.innerHTML = '<div class="report-details-content">' + buildReportWaitHtml(venue) + '</div>';
    bindReportWaitForm();
    renderReportFooter();
    reportBody.scrollTop = resetScroll ? 0 : scrollTop;
    if (focusSelector) {
      const again = reportBody.querySelector(focusSelector);
      if (again) again.focus({ preventScroll: true });
    }
    if (scrollToEnd) scrollPreviewToEnd(reportBody);
  }

  function renderSelectedVenueLocationHtml(venue) {
    const details = VD.getVenueOpenedLocationDetails(venue, activeCity);
    return [
      { text: details.area, className: 'selected-venue-area' },
      { text: details.street, className: 'selected-venue-address' },
      { text: details.postcode, className: 'selected-venue-address' },
    ]
      .filter(function (line) {
        return line.text;
      })
      .map(function (line) {
        return '<p class="' + line.className + '">' + escapeHtml(line.text) + '</p>';
      })
      .join('');
  }

  function getPlatformChipStyle(platform, active) {
    const brand = PLATFORM_COLORS[platform];
    if (!brand) return '';
    if (active) {
      return 'background:' + brand.selected + ';border-color:' + brand.selected + ';color:' + (brand.darkText ? '#081018' : '#FFFFFF') + ';';
    }
    return 'background:' + brand.unselectedBg + ';border-color:' + brand.border + ';color:#A8BED1;';
  }

  function reportProblemMode() {
    return reportFormState.selectedProblemAction !== null;
  }

  function canSubmitProblem() {
    if (reportFormState.selectedProblemAction === 'closed' || reportFormState.selectedProblemAction === 'system_down') {
      return true;
    }
    if (reportFormState.selectedProblemAction === 'other') {
      return reportFormState.selectedIssueType !== null;
    }
    return false;
  }

  function displayedWaitReportRp(venue) {
    const now = Date.now();
    if (venue && !WC.isLocallyLiveWait(venue, now) && PRED.getEffectiveVenueStatus(venue, now) === null) {
      return 15;
    }
    return 10;
  }

  function renderReportFooter() {
    const problemMode = reportProblemMode();
    const canSubmit = problemMode ? canSubmitProblem() : Boolean(reportFormState.waitBucket);
    // App: `${t('report.submit')} · +${rp} RP`, problem.submit and the hint keys.
    let label = t('report.submit', 'Submit report') + ' \u00B7 +' + displayedWaitReportRp(currentReportVenue) + ' RP';
    let hint = '';
    if (problemMode) {
      label = t('problem.submit', 'Submit problem');
      if (!canSubmit) {
        hint = reportFormState.selectedProblemAction === 'other' && reportFormState.selectedIssueType === null
          ? t('problem.chooseIssue', 'Choose an issue.')
          : t('problem.chooseProblem', 'Choose a problem.');
      }
    } else if (!canSubmit) {
      hint = t('report.chooseWaitTime', 'Choose a wait time.');
    }
    reportFooter.innerHTML =
      '<button type="button" class="report-submit-btn' + (canSubmit ? '' : ' disabled') + '" data-report-submit' +
      (canSubmit ? '' : ' disabled') + '>' + isolateRpAmounts(escapeHtml(label)) + '</button>' +
      '<div class="footer-hint-slot">' +
      (hint ? '<p class="report-footer-hint">' + escapeHtml(hint) + '</p>' : '') +
      '</div>';
    const submitBtn = reportFooter.querySelector('[data-report-submit]');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        if (problemMode) {
          if (!canSubmitProblem()) return;
        } else if (!reportFormState.waitBucket) {
          return;
        }
        openDownloadModal();
      });
    }
  }

  function rerenderReport(resetScroll, scrollToEnd) {
    if (!currentReportVenue) return;
    renderReportWaitContent(currentReportVenue, resetScroll, scrollToEnd);
  }

  function bindReportWaitForm() {
    reportBody.querySelectorAll('[data-wait-bucket]').forEach(function (button) {
      button.addEventListener('click', function () {
        reportFormState.waitBucket = button.getAttribute('data-wait-bucket');
        clearProblemSelection();
        rerenderReport(false);
      });
    });

    reportBody.querySelectorAll('[data-platform]').forEach(function (button) {
      button.addEventListener('click', function () {
        const platform = button.getAttribute('data-platform');
        reportFormState.platform = reportFormState.platform === platform ? '' : platform;
        reportBody.querySelectorAll('[data-platform]').forEach(function (chip) {
          const active = chip.getAttribute('data-platform') === reportFormState.platform;
          chip.classList.toggle('active', active);
          chip.setAttribute('style', getPlatformChipStyle(chip.getAttribute('data-platform'), active));
        });
      });
    });

    const problemToggle = reportBody.querySelector('[data-problem-toggle]');
    if (problemToggle) {
      problemToggle.addEventListener('click', function () {
        reportFormState.problemExpanded = !reportFormState.problemExpanded;
        if (!reportFormState.problemExpanded) clearProblemSelection();
        // App: opening the panel scrolls down to show the three options.
        rerenderReport(false, reportFormState.problemExpanded);
      });
    }

    reportBody.querySelectorAll('[data-problem-action]').forEach(function (button) {
      button.addEventListener('click', function () {
        const action = button.getAttribute('data-problem-action');
        reportFormState.waitBucket = null;
        reportFormState.selectedProblemAction = action;
        if (action === 'other') {
          reportFormState.issueExpanded = true;
        } else {
          reportFormState.issueExpanded = false;
          reportFormState.selectedIssueType = null;
          reportFormState.issueNote = '';
        }
        // App: Other issue scrolls down again to show the issue options.
        rerenderReport(false, action === 'other');
      });
    });

    reportBody.querySelectorAll('[data-issue-type]').forEach(function (button) {
      button.addEventListener('click', function () {
        const issueType = button.getAttribute('data-issue-type');
        reportFormState.selectedProblemAction = 'other';
        reportFormState.selectedIssueType = issueType;
        if (issueType !== 'other') reportFormState.issueNote = '';
        rerenderReport(false);
      });
    });

    const issueNote = reportBody.querySelector('[data-issue-note]');
    if (issueNote) {
      issueNote.addEventListener('input', function () {
        reportFormState.issueNote = issueNote.value.slice(0, 500);
      });
    }

    const toggle = reportBody.querySelector('[data-order-made-toggle]');
    if (toggle) {
      toggle.addEventListener('click', function () {
        reportFormState.orderMadeWhenDriverArrives = !reportFormState.orderMadeWhenDriverArrives;
        toggle.classList.toggle('on', reportFormState.orderMadeWhenDriverArrives);
        toggle.setAttribute('aria-pressed', reportFormState.orderMadeWhenDriverArrives ? 'true' : 'false');
      });
    }

    const saveBtn = reportBody.querySelector('[data-save-venue]');
    if (saveBtn) saveBtn.addEventListener('click', () => openDownloadModal(saveBtn, 'saved.appOnly'));
    const shareBtn = reportBody.querySelector('[data-share-venue]');
    if (shareBtn) shareBtn.addEventListener('click', options.deepLink ? () => shareVenue(currentReportVenue) : openDownloadModal);

    const changeBtn = reportBody.querySelector('[data-report-change]');
    if (changeBtn) {
      changeBtn.addEventListener('click', function () {
        showScreen('search');
        renderSearchList();
        pushPreviewScreen('search');
        searchInput.focus();
      });
    }
  }

  function openReportWait(venueId, backScreen) {
    const venue = venueStats.find(function (item) {
      return item.id === venueId;
    });
    if (!venue) return;
    // The share links' venue list (about 800 KB) is read when a pickup point is first
    // opened, not on every visit to the page.
    loadVenuePageIds();

    previousScreen = backScreen || 'home';
    reportVenueId = venueId;
    currentReportVenue = venue;
    resetReportFormState();
    renderReportWaitContent(venue, true);
    showScreen('report-wait');
    rememberSearchQuery();
    pushPreviewScreen('report-wait');
  }

  function saveSelectedCity(city) {
    try {
      localStorage.setItem(CITY_STORAGE_KEY, city);
    } catch (error) {
      // Ignore storage errors in private browsing or restricted contexts.
    }
  }

  function resolveActiveCity(cities) {
    const liveList = Array.isArray(cities) ? cities : [];
    if (liveList.length === 0) return DEFAULT_CITY;

    const urlCity = new URLSearchParams(window.location.search).get('city');
    if (urlCity && liveList.includes(urlCity)) {
      return urlCity;
    }

    try {
      const savedCity = localStorage.getItem(CITY_STORAGE_KEY);
      if (savedCity && liveList.includes(savedCity)) {
        return savedCity;
      }
    } catch (error) {
      // Ignore storage errors in private browsing or restricted contexts.
    }

    // First visit: the live city of the visitor's country, from the browser's time zone
    // (App: launchCountryForTimeZone + PUBLIC_LAUNCH_MARKETS). Otherwise Chicago.
    if (LCS && LCS.launchCountryForTimeZone && LCS.PUBLIC_LAUNCH_MARKETS) {
      const country = LCS.launchCountryForTimeZone(deviceTimeZone());
      const market = country ? LCS.PUBLIC_LAUNCH_MARKETS[country] : null;
      if (market && liveList.includes(market.liveCity)) {
        return market.liveCity;
      }
    }

    if (liveList.includes(DEFAULT_CITY)) {
      return DEFAULT_CITY;
    }

    return liveList[0];
  }

  function dialogFocusables(dialog) {
    return Array.prototype.filter.call(
      dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'),
      function (el) {
        return !el.closest('.hidden') && el.offsetParent !== null;
      }
    );
  }

  function focusDialog(dialog) {
    const items = dialogFocusables(dialog);
    if (items.length) items[0].focus();
  }

  function beginDialog(dialog, trigger) {
    dialogReturnFocus = trigger && trigger.focus ? trigger : document.activeElement;
    dialogReturnSelector = returnSelectorFor(dialogReturnFocus);
    activeDialog = dialog;
    window.setTimeout(function () {
      if (activeDialog === dialog) focusDialog(dialog);
    }, 0);
  }

  // A stable way to find the same control again if a list is redrawn.
  function returnSelectorFor(el) {
    if (!el || !el.getAttribute) return null;
    const attrs = ['data-city', 'data-venue-id', 'data-city-request', 'data-report-submit', 'data-open-app', 'data-save-venue', 'data-share-venue'];
    for (const name of attrs) {
      if (!el.hasAttribute(name)) continue;
      const value = el.getAttribute(name);
      const tag = el.tagName.toLowerCase();
      return value ? tag + '[' + name + '="' + (window.CSS && CSS.escape ? CSS.escape(value) : value.replace(/["\\]/g, '\\$&')) + '"]' : tag + '[' + name + ']';
    }
    return null;
  }

  function canRestoreFocus(el) {
    if (!el || typeof el.focus !== 'function' || !document.contains(el)) return false;
    if (el.closest('.hidden')) return false;
    return el.offsetParent !== null;
  }

  function restoreDialogFocus() {
    const back = dialogReturnFocus;
    const backSelector = dialogReturnSelector;
    dialogReturnFocus = null;
    dialogReturnSelector = null;
    activeDialog = null;
    if (canRestoreFocus(back)) {
      back.focus();
      return;
    }
    // The opener was redrawn while the pop-up was open (for example after a language change).
    const redrawn = backSelector ? rootFind(backSelector) : null;
    if (canRestoreFocus(redrawn)) {
      redrawn.focus();
      return;
    }
    const fallback = rootFind('[data-help-open]') || cityPillBtn;
    if (fallback) fallback.focus();
  }

  // The open message is kept as a key, so it is redrawn in a new language while open.
  let downloadMessage = { id: 'getApp.body', params: null };

  function renderDownloadModal() {
    const text = downloadModal.querySelector('[data-modal-text]');
    if (text) {
      text.innerHTML = webHtml(downloadMessage.id, downloadMessage.params);
      markWebLanguage(text, downloadMessage.id);
    }
    setupStoreButtons();
  }

  function openDownloadModal(trigger, messageId, params) {
    downloadMessage = {
      id: typeof messageId === 'string' && WEB_TEXT[messageId] ? messageId : 'getApp.body',
      params: params || null,
    };
    renderDownloadModal();
    downloadModal.classList.add('open');
    beginDialog(downloadModal, trigger);
  }

  function closeDownloadModal() {
    downloadModal.classList.remove('open');
    if (activeDialog === downloadModal) restoreDialogFocus();
  }

  function openInfoModal(trigger) {
    infoModal.classList.add('open');
    beginDialog(infoModal, trigger);
  }

  function closeInfoModal() {
    infoModal.classList.remove('open');
    if (activeDialog === infoModal) restoreDialogFocus();
  }

  function openSupportModal(trigger) {
    supportModal.classList.add('open');
    beginDialog(supportModal, trigger);
  }

  function closeSupportModal() {
    supportModal.classList.remove('open');
    if (activeDialog === supportModal) restoreDialogFocus();
  }

  function setupSupportControl() {
    const supportEl = rootFind('[data-support]');
    if (!supportEl) return;

    if (supportMode === 'modal') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'help-sheet-row';
      btn.textContent = t('home.help.support', 'Support');
      btn.setAttribute('data-support', '');
      btn.setAttribute('data-i18n', 'home.help.support');
      btn.setAttribute('data-i18n-en', 'Support');
      supportEl.replaceWith(btn);
      btn.addEventListener('click', () => {
        closeHelpSheet({ keepFocus: true });
        openSupportModal(btn);
      });
      rootFind('[data-support-close]').addEventListener('click', closeSupportModal);
      supportModal.addEventListener('click', (event) => {
        if (event.target === supportModal) closeSupportModal();
      });
    }
  }

  function setupStoreButtons() {
    const storeRow = rootFind('[data-store-row]');
    storeRow.innerHTML = '';

    if (APP_STORE_URL) {
      const link = document.createElement('a');
      link.className = 'store-btn primary';
      link.href = APP_STORE_URL;
      link.textContent = webText('store.ios');
      markWebLanguage(link, 'store.ios');
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      storeRow.appendChild(link);
    } else {
      const soon = document.createElement('span');
      soon.className = 'store-btn secondary';
      soon.textContent = webText('store.iosSoon');
      markWebLanguage(soon, 'store.iosSoon');
      storeRow.appendChild(soon);
    }

    if (PLAY_STORE_URL) {
      const link = document.createElement('a');
      link.className = 'store-btn primary';
      link.href = PLAY_STORE_URL;
      link.textContent = webText('store.android');
      markWebLanguage(link, 'store.android');
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      storeRow.appendChild(link);
    } else {
      const soon = document.createElement('span');
      soon.className = 'store-btn secondary';
      soon.textContent = webText('store.androidSoon');
      markWebLanguage(soon, 'store.androidSoon');
      storeRow.appendChild(soon);
    }
  }

  function closeHelpSheet(options) {
    const sheet = rootFind('[data-help-sheet]');
    if (sheet) sheet.classList.add('hidden');
    if (activeDialog === sheet && !(options && options.keepFocus)) restoreDialogFocus();
    else if (activeDialog === sheet) activeDialog = null;
  }

  function openHelpSheet(trigger) {
    const sheet = rootFind('[data-help-sheet]');
    if (!sheet) return;
    sheet.classList.remove('hidden');
    beginDialog(sheet, trigger);
  }

  rootFindAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      rootFindAll('.filter-chip').forEach((item) => {
        const active = item === chip;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      selectedFilter = chip.getAttribute('data-filter');
      const homeScroll = homeScreen.querySelector('.app-scroll');
      if (homeScroll) homeScroll.scrollTop = 0;
      renderHomeList();
    });
  });

  // --- Touch, like the app's Home screen (app 1.0.3): swipe sideways for the next tab, hold a
  // pickup point for Save and Share. Same numbers as the app: 50 px, 1.5 times more sideways than
  // up or down, no jump from the last tab to the first, mirrored in right-to-left languages; 0.8 s.
  const holdSheet = rootFind('[data-hold-sheet]');
  let heldVenue = null;
  let fingerStillDown = false;

  function openHoldSheet(card) {
    const venue = venueStats.find((item) => item.id === card.getAttribute('data-venue-id'));
    if (!venue) return;
    loadVenuePageIds(); // for the shared link, as when a pickup point is opened
    heldVenue = venue;
    const text = (selector) => { const el = card.querySelector(selector); return el ? el.textContent : ''; };
    rootFind('[data-hold-title]').textContent = text('.venue-name');
    rootFind('[data-hold-area]').textContent = text('.venue-area');
    holdSheet.classList.remove('hidden');
    if (navigator.vibrate) { try { navigator.vibrate(10); } catch (error) { /* not allowed: no matter */ } }
    beginDialog(holdSheet, card);
  }

  function closeHoldSheet() {
    holdSheet.classList.add('hidden');
    if (activeDialog === holdSheet) restoreDialogFocus();
  }

  // Letting go after holding must not press anything in the sheet that has just opened.
  holdSheet.addEventListener('click', (event) => {
    if (!fingerStillDown) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  holdSheet.addEventListener('pointerdown', () => { fingerStillDown = false; }, true);
  const fingerUp = () => { if (fingerStillDown) window.setTimeout(() => { fingerStillDown = false; }, 60); };
  window.addEventListener('pointerup', fingerUp);
  window.addEventListener('pointercancel', fingerUp);
  rootFind('[data-hold-cancel]').addEventListener('click', closeHoldSheet);
  holdSheet.addEventListener('click', (event) => { if (event.target === holdSheet) closeHoldSheet(); });
  rootFind('[data-hold-save]').addEventListener('click', () => {
    closeHoldSheet();
    openDownloadModal(null, 'saved.appOnly');
  });
  rootFind('[data-hold-share]').addEventListener('click', () => {
    const venue = heldVenue;
    closeHoldSheet();
    if (options.deepLink) shareVenue(venue);
    else openDownloadModal();
  });

  (function setupHomeTouch() {
    const area = homeScreen.querySelector('.app-scroll');
    if (!area) return;
    let start = null;
    let holdTimer = null;
    let skipClick = false;
    const stopHold = () => { window.clearTimeout(holdTimer); holdTimer = null; };
    const scale = () => { const box = area.getBoundingClientRect(); return area.offsetWidth ? box.width / area.offsetWidth : 1; };

    area.addEventListener('pointerdown', (event) => {
      skipClick = false;
      stopHold();
      start = null;
      if (!event.isPrimary || event.button > 0) return;
      start = { x: event.clientX, y: event.clientY, touch: event.pointerType !== 'mouse' };
      const card = event.target.closest ? event.target.closest('.venue-card') : null;
      if (!card) return;
      holdTimer = window.setTimeout(() => {
        holdTimer = null;
        start = null;
        skipClick = true;
        fingerStillDown = true;
        openHoldSheet(card);
      }, 800);
    });
    area.addEventListener('pointermove', (event) => {
      if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) stopHold();
    });
    window.addEventListener('pointerup', (event) => {
      stopHold();
      if (!start) return;
      const k = scale();
      const dx = (event.clientX - start.x) / k;
      const dy = (event.clientY - start.y) / k;
      start = null;
      // A drag is not a tap (with a mouse the browser would still count it as one).
      if (Math.hypot(dx, dy) > 10) skipClick = true;
      window.setTimeout(() => { skipClick = false; }, 400);
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      const chips = rootFindAll('.filter-chip');
      const now = Array.prototype.findIndex.call(chips, (chip) => chip.getAttribute('data-filter') === selectedFilter);
      const rtl = window.getComputedStyle(chips[0].parentElement).direction === 'rtl';
      const next = chips[now + ((rtl ? dx > 0 : dx < 0) ? 1 : -1)];
      if (now >= 0 && next) next.click();
    });
    area.addEventListener('pointercancel', () => { stopHold(); start = null; });
    // The finger that held or swiped must not also open the card under it.
    area.addEventListener('click', (event) => {
      if (!skipClick || !event.isTrusted) return;
      skipClick = false;
      event.preventDefault();
      event.stopPropagation();
    }, true);
    // A held finger opens our sheet, not the browser's own menu.
    area.addEventListener('contextmenu', (event) => {
      if (start && start.touch && event.target.closest('.venue-card')) event.preventDefault();
    });
    area.addEventListener('dragstart', (event) => event.preventDefault());
  })();

  // Swipe back, like the app: from left to right (right to left in right-to-left languages) leaves
  // Language, Browse cities, Search, a pickup point and the practice report. The screen follows the
  // finger; 70 px, or a quick flick of 30 px, goes back (app: PracticeReportScreen.tsx).
  (function setupBackSwipe() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    const backButton = {
      city: '[data-city-close]',
      search: '[data-search-back]',
      language: '[data-language-close]',
      'report-wait': '[data-report-back]',
      practice: '[data-practice-back]',
    };
    Object.keys(backButton).forEach((name) => {
      const screen = rootFind('[data-screen="' + name + '"]');
      if (!screen) return;
      let start = null;
      let moving = false;
      let pressed = null;
      let skipClick = false;
      const settle = () => { screen.style.transition = ''; screen.style.transform = ''; };
      // The movement to the "back" side, in the preview's own pixels.
      const inward = (event) => {
        const box = screen.getBoundingClientRect();
        const k = screen.offsetWidth ? box.width / screen.offsetWidth : 1;
        const dx = (event.clientX - start.x) / k;
        return { back: start.rtl ? -dx : dx, dx: dx, dy: (event.clientY - start.y) / k };
      };
      const slideTo = (x, then) => {
        if (reduced && reduced.matches) { then(); return; }
        screen.style.transition = 'transform 0.16s ease-out';
        screen.style.transform = x ? 'translateX(' + x + 'px)' : '';
        window.setTimeout(then, 170);
      };
      const goBack = () => {
        const finished = name === 'practice' && practiceState && practiceState.complete;
        const button = rootFind(finished ? '[data-practice-continue]' : backButton[name]);
        if (button) button.click();
        // Back goes through the browser's history: wait until the other screen shows.
        const clear = (tries) => {
          if (screen.classList.contains('hidden') || tries === 0) settle();
          else window.setTimeout(() => clear(tries - 1), 25);
        };
        clear(20);
      };

      screen.addEventListener('pointerdown', (event) => {
        skipClick = false;
        start = null;
        moving = false;
        pressed = { x: event.clientX, y: event.clientY };
        if (!event.isPrimary || event.button > 0 || activeDialog) return;
        if (event.target.closest && event.target.closest('input, textarea, select')) return;
        start = { x: event.clientX, y: event.clientY, at: Date.now(), rtl: window.getComputedStyle(screen).direction === 'rtl' };
      });
      window.addEventListener('pointermove', (event) => {
        if (!start || !event.isPrimary) return;
        const m = inward(event);
        if (!moving) {
          if (Math.abs(m.dy) > 12 && Math.abs(m.dy) > Math.abs(m.dx)) { start = null; return; }
          if (m.back < 12 || Math.abs(m.dx) < Math.abs(m.dy) * 1.5) return;
          moving = true;
        }
        if (reduced && reduced.matches) return;
        screen.style.transition = 'none';
        screen.style.transform = 'translateX(' + (start.rtl ? -1 : 1) * Math.max(0, m.back) + 'px)';
      });
      window.addEventListener('pointerup', (event) => {
        // A drag is not a tap (with a mouse the browser would still count it as one).
        if (pressed && Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) > 10) {
          skipClick = true;
          window.setTimeout(() => { skipClick = false; }, 400);
        }
        pressed = null;
        if (!start || !event.isPrimary) return;
        const m = inward(event);
        const quick = m.back / Math.max(1, Date.now() - start.at) > 0.5;
        const side = start.rtl ? -1 : 1;
        const wasMoving = moving;
        start = null;
        moving = false;
        if (!wasMoving) return;
        if (m.back > 70 || (quick && m.back > 30)) slideTo(side * screen.offsetWidth, goBack);
        else slideTo(0, settle);
      });
      window.addEventListener('pointercancel', () => {
        if (moving) slideTo(0, settle);
        start = null;
        moving = false;
      });
      // The finger that swiped must not also press what is under it.
      screen.addEventListener('click', (event) => {
        if (!skipClick || !event.isTrusted) return;
        skipClick = false;
        event.preventDefault();
        event.stopPropagation();
      }, true);
      screen.addEventListener('dragstart', (event) => event.preventDefault());
    });
  })();

  cityPillBtn.addEventListener('click', openCityPicker);
  rootFind('[data-city-close]').addEventListener('click', previewBack);
  citySearchInput.addEventListener('input', renderCityList);

  rootFind('[data-open-search]').addEventListener('click', () => {
    searchReturnScreen = 'home';
    searchInput.value = '';
    showScreen('search');
    renderSearchList();
    pushPreviewScreen('search');
    searchInput.focus();
  });

  rootFind('[data-report-wait-btn]').addEventListener('click', openReportWaitSearch);
  rootFind('[data-use-location]').addEventListener('click', askLocationAgain);
  watchLocationPermission();
  rootFind('[data-location-line]').addEventListener('click', askLocationAgain);
  rootFind('[data-location-retry]').addEventListener('click', askLocationAgain);
  rootFind('[data-location-cancel]').addEventListener('click', closeLocationSheet);
  rootFind('[data-location-cities]').addEventListener('click', () => { closeLocationSheet(); openCityPicker(); });
  rootFind('[data-location-sheet]').addEventListener('click', (event) => { if (event.target === event.currentTarget) closeLocationSheet(); });
  rootFindAll('[data-open-app]').forEach((button) => {
    button.addEventListener('click', function () {
      openDownloadModal(button);
    });
  });
  rootFind('[data-help-open]').addEventListener('click', function (event) {
    openHelpSheet(event.currentTarget);
  });
  rootFind('[data-help-close]').addEventListener('click', closeHelpSheet);
  rootFind('[data-help-sheet]').addEventListener('click', (event) => {
    if (event.target === rootFind('[data-help-sheet]')) closeHelpSheet();
  });
  rootFind('[data-home-brand]').addEventListener('click', () => {
    selectedFilter = 'All';
    rootFindAll('.filter-chip').forEach((chip) => {
      const active = chip.getAttribute('data-filter') === 'All';
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    // Going Home from a preview screen is a new step, so on-screen Back from a later screen returns here.
    if (history.state && history.state.prPreview && history.state.prScreen !== 'home') pushPreviewScreen('home');
    showScreen('home');
    const homeScroll = homeScreen.querySelector('.app-scroll');
    if (homeScroll) homeScroll.scrollTop = 0;
    renderHomeList();
  });

  rootFind('[data-search-back]').addEventListener('click', previewBack);

  searchInput.addEventListener('input', function () {
    rememberSearchQuery();
    renderSearchList();
  });

  // App 1.0.3: the clear button empties the search and keeps the keyboard up.
  function updateSearchClear() {
    if (!searchClearBtn) return;
    const hasText = searchInput.value.length > 0;
    searchClearBtn.classList.toggle('hidden', !hasText);
    if (searchClearBtn.parentElement) searchClearBtn.parentElement.classList.toggle('has-clear', hasText);
  }
  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', function () {
      searchInput.value = '';
      rememberSearchQuery();
      renderSearchList();
      searchInput.focus({ preventScroll: true });
    });
  }

  rootFind('[data-report-back]').addEventListener('click', previewBack);

  const howItWorksBtn = rootFind('[data-how-it-works]');
  if (options.howItWorksScrollTo) {
    howItWorksBtn.addEventListener('click', () => {
      closeHelpSheet();
      const target = document.querySelector(options.howItWorksScrollTo);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  } else {
    howItWorksBtn.addEventListener('click', () => {
      closeHelpSheet({ keepFocus: true });
      openInfoModal(howItWorksBtn);
    });
    rootFind('[data-info-close]').addEventListener('click', closeInfoModal);
    infoModal.addEventListener('click', (event) => {
      if (event.target === infoModal) closeInfoModal();
    });
  }

  rootFind('[data-modal-close]').addEventListener('click', closeDownloadModal);
  downloadModal.addEventListener('click', (event) => {
    if (event.target === downloadModal) closeDownloadModal();
  });

  setupStoreButtons();
  setupSupportControl();

  window.addEventListener('popstate', function (event) {
    const state = event.state;
    if (state && state.prPreview) applyPreviewHistory(state);
    else applyPreviewHistory(null);
  });

  document.addEventListener('keydown', function (event) {
    if (!activeDialog || activeDialog.classList.contains('hidden') || !(root.contains(activeDialog) || layer.contains(activeDialog))) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (activeDialog === downloadModal) closeDownloadModal();
      else if (activeDialog === infoModal) closeInfoModal();
      else if (activeDialog === supportModal) closeSupportModal();
      else if (activeDialog === holdSheet) closeHoldSheet();
      else if (activeDialog === rootFind('[data-location-sheet]')) closeLocationSheet();
      else closeHelpSheet();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = dialogFocusables(activeDialog);
    if (!items.length) {
      event.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !activeDialog.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !activeDialog.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });

  if (options.resetOnLoad) {
    resetPreviewHome();
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) resetPreviewHome();
    });
  }

  // Re-draw everything that shows app words in the new language.
  function applyLanguage() {
    const phone = rootFind('.phone-screen');
    if (phone) {
      phone.setAttribute('lang', languageCode);
      phone.setAttribute('dir', isRtlLanguage(languageCode) ? 'rtl' : 'ltr');
    }
    applyStaticTranslations();
    renderDownloadModal();
    updateFirstTab();
    if (onboardingScreen && !onboardingScreen.classList.contains('hidden')) renderOnboardingSlide();
    if (practiceState && !practiceScreen.classList.contains('hidden')) rerenderPractice(null);
    if (!languageScreen.classList.contains('hidden')) renderLanguageList();
    // Keeps the chosen wait, delivery app, open problem options, typed note and scroll position.
    if (currentReportVenue && !reportWaitScreen.classList.contains('hidden')) rerenderReport(false);
    if (!searchScreen.classList.contains('hidden')) rerenderSearchKeepingInput();
    if (!cityScreen.classList.contains('hidden')) {
      const top = cityListBody.scrollTop;
      renderCityList();
      cityListBody.scrollTop = top;
    }
    if (venueStats.length || loadError) {
      const scroller = homeScreen.querySelector('.app-scroll');
      const top = scroller ? scroller.scrollTop : 0;
      renderHomeList();
      if (scroller) scroller.scrollTop = top;
    }
  }

  // Re-draw Search in the new language. The query and every typed suggestion field are kept
  // (they live in state), and the field being typed in gets its cursor back. No data request.
  function rerenderSearchKeepingInput() {
    const active = document.activeElement;
    const fieldAttr = active && searchScreen.contains(active)
      ? ['data-suggestion-name', 'data-suggestion-address', 'data-suggestion-postcode', 'data-suggestion-note'].find((attr) => active.hasAttribute(attr))
      : null;
    const caret = fieldAttr && typeof active.selectionStart === 'number' ? [active.selectionStart, active.selectionEnd] : null;
    const scroller = searchScreen.querySelector('.report-search-scroll');
    const top = scroller ? scroller.scrollTop : 0;
    renderSearchList();
    if (scroller) scroller.scrollTop = top;
    if (fieldAttr) {
      const again = searchScreen.querySelector('[' + fieldAttr + ']');
      if (again) {
        again.focus({ preventScroll: true });
        if (caret) {
          try { again.setSelectionRange(caret[0], caret[1]); } catch (error) { /* not a text field */ }
        }
      }
    }
  }

  // ---- Language screen (app: LanguagePickerScreen; onboarding uses the full list) ----
  const languageScreen = rootFind('[data-screen="language"]');
  const languageList = rootFind('[data-language-list]');
  const languageSearch = rootFind('[data-language-search]');
  let languageMoreExpanded = false;
  let languageFullList = false;
  let languageReturnScreen = null;
  let languageReturnFocus = null;
  let languageCloseTimer = null;

  function normalizeLanguageSearchText(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }

  function renderLanguageList() {
    const query = normalizeLanguageSearchText(languageSearch.value);
    let rows;
    let showMore = false;
    if (query) {
      rows = LANGUAGE_ENTRIES.filter((entry) =>
        normalizeLanguageSearchText(entry.name).includes(query) ||
        normalizeLanguageSearchText(entry.display).includes(query) ||
        normalizeLanguageSearchText(entry.code).includes(query));
    } else if (languageFullList || !CC || !CC.buildLanguagePickerSections) {
      rows = LANGUAGE_ENTRIES.slice();
    } else {
      const sections = CC.buildLanguagePickerSections(activeCity, LANGUAGE_ENTRIES, languageCode, () => true);
      rows = languageMoreExpanded ? sections.recommended.concat(sections.more) : sections.recommended;
      showMore = !languageMoreExpanded && sections.more.length > 0;
    }
    const html = rows.map((entry) => {
      const active = entry.code === languageCode;
      return (
        '<button type="button" class="language-row' + (active ? ' active' : '') + '" data-language-code="' + escapeHtml(entry.code) + '"' +
        (active ? ' aria-current="true"' : '') + '>' +
        '<span class="language-row-text" lang="' + escapeHtml(entry.code) + '">' + escapeHtml(entry.display) + '</span>' +
        (active ? '<span class="language-row-active">' + escapeHtml(t('common.active', 'Active')) + '</span>' : '') +
        '</button>'
      );
    }).join('');
    languageList.innerHTML =
      (rows.length ? html : '<p class="language-no-results">' + escapeHtml(t('language.noResults', 'No languages found')) + '</p>') +
      (showMore
        ? '<button type="button" class="language-more-row" data-language-more><span>' + escapeHtml(t('language.more', 'More languages')) + '</span>' + prIcon('chevron', 18) + '</button>'
        : '');
    languageList.querySelectorAll('[data-language-code]').forEach((button) => {
      button.addEventListener('click', () => selectLanguage(button.getAttribute('data-language-code')));
    });
    const more = languageList.querySelector('[data-language-more]');
    if (more) {
      more.addEventListener('click', () => {
        languageMoreExpanded = true;
        renderLanguageList();
        const next = languageList.querySelectorAll('.language-row')[LANGUAGE_ENTRIES.length ? 15 : 0];
        if (next) next.focus({ preventScroll: true });
      });
    }
  }

  function openLanguageScreen(trigger) {
    languageReturnFocus = trigger || null;
    languageReturnScreen = onboardingActive
      ? (!onboardingScreen.classList.contains('hidden') ? 'onboarding' : 'location-intro')
      : null;
    // App: the onboarding control lists every language; Home shows recommended + More languages.
    languageFullList = Boolean(languageReturnScreen);
    languageMoreExpanded = false;
    languageSearch.value = '';
    renderLanguageList();
    showScreen('language');
    languageList.scrollTop = 0;
    if (!languageReturnScreen) pushPreviewScreen('language');
    languageSearch.focus({ preventScroll: true });
  }

  function closeLanguageScreen() {
    if (languageCloseTimer) {
      clearTimeout(languageCloseTimer);
      languageCloseTimer = null;
    }
    if (languageReturnScreen) {
      showScreen(languageReturnScreen);
      if (languageReturnScreen === 'onboarding') renderOnboardingSlide();
      languageReturnScreen = null;
    } else {
      previewBack();
    }
    const focusTarget = languageReturnFocus;
    languageReturnFocus = null;
    // Back goes through browser history, so wait until the previous screen is showing again.
    const restore = (tries) => {
      if (!focusTarget || !document.contains(focusTarget)) return;
      if (focusTarget.offsetParent !== null) focusTarget.focus({ preventScroll: true });
      else if (tries > 0) setTimeout(() => restore(tries - 1), 40);
    };
    restore(10);
  }

  async function selectLanguage(code) {
    if (!code || code === languageCode) return;
    const ok = await setLanguage(code);
    if (!ok) return;
    // App: closes shortly after a successful choice.
    languageCloseTimer = setTimeout(() => {
      languageCloseTimer = null;
      if (!languageScreen.classList.contains('hidden')) closeLanguageScreen();
    }, 250);
  }

  rootFindAll('[data-open-language]').forEach((button) => {
    button.addEventListener('click', () => openLanguageScreen(button));
  });
  rootFind('[data-language-close]').addEventListener('click', closeLanguageScreen);
  languageSearch.addEventListener('input', renderLanguageList);
  // Same choice in another tab of this site, or from the website header in this tab.
  window.addEventListener('storage', (event) => {
    if (event.key === I18N_STORAGE_KEY && event.newValue && event.newValue !== languageCode && LANGUAGE_CODE_SET.has(event.newValue)) {
      setLanguage(event.newValue, { persist: false });
    }
  });
  window.addEventListener('pickupradar-language', (event) => {
    const code = event.detail && event.detail.code;
    if (code && code !== languageCode && LANGUAGE_CODE_SET.has(code)) {
      setLanguage(code, { persist: false });
    }
  });

  // ---- Back to top (app: Home after one screen of scrolling, Browse cities after 240) ----
  function setupScrollTop(scroller, button, threshold) {
    if (!scroller || !button) return;
    const update = () => {
      const limit = typeof threshold === 'number' ? threshold : scroller.clientHeight;
      button.classList.toggle('hidden', scroller.scrollTop <= limit);
    };
    scroller.addEventListener('scroll', update, { passive: true });
    button.addEventListener('click', () => {
      scroller.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }
  setupScrollTop(homeScreen.querySelector('.app-scroll'), rootFind('[data-home-top]'));
  setupScrollTop(cityListBody, rootFind('[data-city-top]'), 240);

  // ---- Live updates (app: private city:<slug> broadcast "stats_changed") ----
  // Receive-only Supabase Realtime channel with the public anon key, then re-fetch the
  // same read-only stats. Nothing is ever sent except the join and heartbeats.
  const REALTIME_URL = SUPABASE_URL.replace(/^http/, 'ws') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(SUPABASE_ANON_KEY) + '&vsn=1.0.0';
  const STATS_MIN_REFRESH_MS = 5000;
  const STATS_DELAY_MIN_MS = 300;
  const STATS_DELAY_MAX_MS = 1000;
  const RECONNECT_DELAYS_MS = [1000, 2000, 5000, 10000, 30000];
  let rtSocket = null;
  let rtTopic = null;
  let rtRef = 0;
  let rtHeartbeat = null;
  let rtRetry = 0;
  let rtRetryTimer = null;
  let statsRefreshTimer = null;
  let statsRefreshInFlight = false;
  let statsRefreshQueued = false;

  function cityTopic(city) {
    return 'city:' + String(city || '').trim().toLowerCase().replace(/\s+/g, '-');
  }

  function requestStatsRefresh() {
    if (!isShowing() || !lastVenueRows || statsRefreshTimer) return;
    const jitter = STATS_DELAY_MIN_MS + Math.floor(Math.random() * (STATS_DELAY_MAX_MS - STATS_DELAY_MIN_MS + 1));
    const wait = Math.max(jitter, lastStatsRefreshAt + STATS_MIN_REFRESH_MS - Date.now());
    statsRefreshTimer = setTimeout(runStatsRefresh, wait);
  }

  async function runStatsRefresh() {
    statsRefreshTimer = null;
    if (!isShowing()) return;
    if (statsRefreshInFlight || cityLoadInFlight || !lastVenueRows) {
      statsRefreshQueued = true;
      if (!statsRefreshInFlight) setTimeout(() => { if (statsRefreshQueued) { statsRefreshQueued = false; requestStatsRefresh(); } }, 1000);
      return;
    }
    statsRefreshInFlight = true;
    lastStatsRefreshAt = Date.now();
    const city = activeCity;
    try {
      const generation = cityLoadGeneration;
      const rows = await fetchStatsRows(city);
      if (!isShowing() || generation !== cityLoadGeneration) return;
      if (city !== activeCity || !lastVenueRows) return;
      lastStatsRows = rows;
      venueStats = buildVenueStats(lastVenueRows, rows);
      rerenderAfterLiveUpdate();
    } catch (error) {
      // Keep showing the last data; the next update or reconnect tries again.
    } finally {
      statsRefreshInFlight = false;
      if (statsRefreshQueued) {
        statsRefreshQueued = false;
        requestStatsRefresh();
      }
    }
  }

  function rerenderAfterLiveUpdate() {
    const active = document.activeElement;
    if (!homeScreen.classList.contains('hidden')) {
      const scroller = homeScreen.querySelector('.app-scroll');
      const top = scroller ? scroller.scrollTop : 0;
      const focusedId = active && homeBody.contains(active) ? active.getAttribute('data-venue-id') : null;
      renderHomeList();
      if (scroller) scroller.scrollTop = top;
      if (focusedId) {
        const card = homeBody.querySelector('.venue-card[data-venue-id="' + focusedId.replace(/"/g, '') + '"]');
        if (card) card.focus({ preventScroll: true });
      }
    }
    if (!searchScreen.classList.contains('hidden')) {
      const typing = active && (missingZero.contains(active) || missingResults.contains(active));
      if (!typing) {
        const scroller = searchScreen.querySelector('.report-search-scroll');
        const top = scroller ? scroller.scrollTop : 0;
        renderSearchList();
        if (scroller) scroller.scrollTop = top;
      }
    }
    if (!reportWaitScreen.classList.contains('hidden') && currentReportVenue) {
      const fresh = venueStats.find((item) => item.id === currentReportVenue.id);
      const typing = active && reportBody.contains(active) && (active.tagName === 'TEXTAREA' || active.tagName === 'INPUT');
      if (fresh) currentReportVenue = fresh;
      if (fresh && !typing) rerenderReport(false);
    }
  }

  function stopRealtimeSocket() {
    if (rtHeartbeat) clearInterval(rtHeartbeat);
    rtHeartbeat = null;
    if (rtRetryTimer) clearTimeout(rtRetryTimer);
    rtRetryTimer = null;
    const socket = rtSocket;
    rtSocket = null;
    rtTopic = null;
    if (socket) {
      socket.onopen = socket.onmessage = socket.onclose = socket.onerror = null;
      try { socket.close(); } catch (error) { /* already closed */ }
    }
  }

  function scheduleRealtimeReconnect() {
    if (rtRetryTimer || !isShowing()) return;
    const delay = RECONNECT_DELAYS_MS[Math.min(rtRetry, RECONNECT_DELAYS_MS.length - 1)];
    rtRetry += 1;
    rtRetryTimer = setTimeout(() => {
      rtRetryTimer = null;
      connectRealtime();
    }, delay);
  }

  function connectRealtime() {
    if (!('WebSocket' in window) || !isShowing()) return;
    if (rtSocket && rtTopic === cityTopic(activeCity)) return;
    stopRealtimeSocket();
    const topic = cityTopic(activeCity);
    const channel = 'realtime:' + topic;
    let socket;
    try {
      socket = new WebSocket(REALTIME_URL);
    } catch (error) {
      scheduleRealtimeReconnect();
      return;
    }
    rtSocket = socket;
    rtTopic = topic;
    const joinRef = String(++rtRef);
    const send = (message) => {
      if (socket.readyState === 1) socket.send(JSON.stringify(message));
    };
    socket.onopen = () => {
      send({
        topic: channel,
        event: 'phx_join',
        payload: {
          config: { broadcast: { ack: false, self: false }, presence: { key: '' }, postgres_changes: [], private: true },
          access_token: SUPABASE_ANON_KEY,
        },
        ref: joinRef,
        join_ref: joinRef,
      });
      rtHeartbeat = setInterval(() => send({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(++rtRef) }), 25000);
    };
    socket.onmessage = (event) => {
      let message;
      try { message = JSON.parse(event.data); } catch (error) { return; }
      if (!message || message.topic !== channel) return;
      if (message.event === 'phx_reply' && message.ref === joinRef) {
        if (message.payload && message.payload.status === 'ok') {
          rtRetry = 0;
          // App: catch up once subscribed, in case a report arrived while disconnected.
          requestStatsRefresh();
        } else {
          socket.close();
        }
        return;
      }
      if (message.event === 'broadcast' && message.payload && message.payload.event === 'stats_changed') {
        requestStatsRefresh();
        return;
      }
      if (message.event === 'phx_error' || message.event === 'phx_close') socket.close();
    };
    socket.onerror = () => {};
    socket.onclose = () => {
      if (rtSocket !== socket) return;
      if (rtHeartbeat) clearInterval(rtHeartbeat);
      rtHeartbeat = null;
      rtSocket = null;
      rtTopic = null;
      scheduleRealtimeReconnect();
    };
  }

  // ---- Live only while it can be seen (app: only in the foreground) ----
  // With the tab hidden, or the phone scrolled out of view for ten seconds, the preview stops:
  // no live connection, no requests, no redraws. Back in view it redraws at once and catches up.
  // While it shows: a redraw every 30 seconds and the waits every 2 minutes, like the app.
  const REDRAW_MS = 30 * 1000;
  const STATS_POLL_MS = 120 * 1000;
  const OUT_OF_VIEW_MS = 10 * 1000;
  let inView = false;
  let outOfViewTimer = null;

  function isShowing() {
    return inView && !document.hidden;
  }

  function liveWaitScreenShowing() {
    return !homeScreen.classList.contains('hidden') || !reportWaitScreen.classList.contains('hidden');
  }

  // Rebuild from the data already loaded, so a wait older than two hours stops showing
  // as live. No network request.
  function redrawWaits() {
    if (!isShowing() || !lastVenueRows || !lastStatsRows || cityLoadInFlight) return;
    venueStats = buildVenueStats(lastVenueRows, lastStatsRows);
    rerenderAfterLiveUpdate();
  }

  function showingChanged() {
    if (!isShowing()) {
      clearTimeout(statsRefreshTimer);
      statsRefreshTimer = null;
      statsRefreshQueued = false;
      stopRealtimeSocket();
      return;
    }
    rtRetry = 0;
    connectRealtime();
    // Also covers a blocked live channel.
    redrawWaits();
    if (Date.now() - lastStatsRefreshAt > 20000) requestStatsRefresh();
  }

  function setInView(next) {
    clearTimeout(outOfViewTimer);
    if (next === inView) return;
    if (next) {
      inView = true;
      showingChanged();
      return;
    }
    outOfViewTimer = setTimeout(() => {
      inView = false;
      showingChanged();
    }, OUT_OF_VIEW_MS);
  }

  function startLiveUpdates() {
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => setInView(entries[entries.length - 1].isIntersecting)).observe(root);
    } else {
      setInView(true);
    }
    document.addEventListener('visibilitychange', showingChanged);
    setInterval(redrawWaits, REDRAW_MS);
    setInterval(() => {
      if (isShowing() && liveWaitScreenShowing()) requestStatsRefresh();
    }, STATS_POLL_MS);
  }

  // ---- Tutorial (app: OnboardingScreen, then LocationIntroScreen) ----
  const TUTORIAL_STORAGE_KEY = 'pickupradar_preview_tutorial_seen_v1';
  const ONBOARDING_SLIDES = [
    {
      title: 'Know the wait before you go',
      body: 'See recent pickup waits at restaurants and stores before you head there, so you can avoid wasting time at slow pickups.',
    },
    {
      title: 'See what drivers are reporting now',
      body: 'PickupRadar uses recent driver reports for live wait times. When fresh reports are limited, it may show a clearly labelled Likely Fast or Likely Slow estimate.',
    },
    {
      title: 'Help the next driver — they help you',
      body: 'Report your wait in seconds. Your report helps other drivers choose better pickups — and their reports help you on your next job. You earn RadarPoints for contributing.',
    },
  ];
  let onboardingIndex = 0;
  let tutorialReplay = false;
  let tutorialListenersReady = false;

  function tutorialAlreadySeen() {
    try {
      return localStorage.getItem(TUTORIAL_STORAGE_KEY) === '1';
    } catch (error) {
      return false;
    }
  }

  function rememberTutorialSeen() {
    try {
      localStorage.setItem(TUTORIAL_STORAGE_KEY, '1');
    } catch (error) {
      // Storage blocked: the tutorial simply shows again next time.
    }
  }

  function loadTutorialImages(screen) {
    screen.querySelectorAll('img[data-src]').forEach((img) => {
      if (!img.getAttribute('src')) img.setAttribute('src', img.getAttribute('data-src'));
    });
  }

  function renderOnboardingSlide() {
    const slide = ONBOARDING_SLIDES[onboardingIndex];
    const number = onboardingIndex + 1;
    onboardingScreen.querySelector('[data-onb-title]').textContent = t('onboarding.slide' + number + '.title', slide.title);
    onboardingScreen.querySelector('[data-onb-text]').textContent = t('onboarding.slide' + number + '.body', slide.body);
    onboardingScreen.querySelectorAll('[data-onb-img]').forEach((img) => {
      img.classList.toggle('active', Number(img.getAttribute('data-onb-img')) === onboardingIndex);
    });
    onboardingScreen.querySelectorAll('[data-onb-dot]').forEach((dot) => {
      const current = Number(dot.getAttribute('data-onb-dot')) === onboardingIndex;
      dot.classList.toggle('active', current);
      if (current) dot.setAttribute('aria-current', 'step');
      else dot.removeAttribute('aria-current');
    });
    const isLast = onboardingIndex === ONBOARDING_SLIDES.length - 1;
    // App 1.0.3: "Try a practice report" sits above Continue on the last slide.
    onboardingScreen.querySelector('[data-onb-practice]').classList.toggle('hidden', !isLast);
    onboardingScreen.querySelector('[data-onb-next]').textContent = isLast ? t('onboarding.getStarted', 'Continue') : t('onboarding.next', 'Next');
    const body = onboardingScreen.querySelector('[data-onb-body]');
    if (body) body.scrollTop = 0;
  }

  function goToOnboardingSlide(next) {
    const clamped = Math.max(0, Math.min(next, ONBOARDING_SLIDES.length - 1));
    if (clamped === onboardingIndex) return;
    onboardingIndex = clamped;
    renderOnboardingSlide();
  }

  function endTutorialReplay() {
    tutorialReplay = false;
    onboardingActive = false;
    showScreen('home');
    // App: the replay starts from How it works and goes back there.
    reopenHowItWorks();
  }

  function reopenHowItWorks() {
    openInfoModal(rootFind('[data-help-open]'));
  }

  // Leave How it works for another screen without moving focus back to Help.
  function leaveHowItWorks() {
    infoModal.classList.remove('open');
    if (activeDialog === infoModal) activeDialog = null;
  }

  // ---- Practice report (app: PracticeReportScreen, 1.0.3 R061) ----
  // Nothing is sent and nothing is saved: it only shows how reporting works.
  let practiceFrom = null; // 'onboarding' or 'how'
  let practiceState = null;

  function openPractice(from) {
    practiceFrom = from;
    practiceState = { bucket: null, platform: '', arrival: false, complete: false };
    renderPractice();
    showScreen('practice');
    const first = practiceScreen.querySelector('[data-practice-back]');
    if (first) first.focus({ preventScroll: true });
  }

  // Back (not finished) or Continue (finished), as in the app.
  function leavePractice(finished) {
    const from = practiceFrom;
    practiceFrom = null;
    practiceState = null;
    if (from === 'onboarding') {
      showScreen('onboarding');
      if (finished) {
        // Same as Continue on the last slide.
        showLocationIntro();
      } else {
        const button = onboardingScreen.querySelector('[data-onb-practice]');
        if (button) button.focus({ preventScroll: true });
      }
      return;
    }
    showScreen('home');
    reopenHowItWorks();
  }

  function renderPractice() {
    if (!practiceState) return;
    if (practiceState.complete) {
      practiceScreen.innerHTML =
        '<div class="practice-complete">' +
        '<span class="practice-complete-icon">' + prIcon('checkmark-circle', 72) + '</span>' +
        '<h2 class="practice-complete-title">' + escapeHtml(t('practice.complete.title', 'Practice complete!')) + '</h2>' +
        '<p class="practice-complete-body">' + escapeHtml(t('practice.complete.body', "That's all it takes. Real wait reports help other drivers and earn you RadarPoints.")) + '</p>' +
        '</div>' +
        '<div class="practice-footer"><button type="button" class="report-submit-btn" data-practice-continue>' + escapeHtml(t('practice.continue', 'Continue')) + '</button></div>';
      practiceScreen.querySelector('[data-practice-continue]').addEventListener('click', () => leavePractice(true));
      return;
    }
    const waitTiles = WAIT_BUCKETS.map(function (bucket) {
      const colors = WC.WAIT_BUCKET_COLORS[bucket];
      const active = practiceState.bucket === bucket;
      const style = active
        ? 'background:' + colors.backgroundColor + ';border-color:' + colors.borderColor + ';color:' + colors.color + ';'
        : 'background:' + waitColorWithAlpha(colors.backgroundColor, 0x26) + ';border-color:' + waitColorWithAlpha(colors.borderColor, 0x80) + ';color:' + waitColorWithAlpha(colors.backgroundColor, 0xd0) + ';';
      return '<button type="button" class="wait-tile' + (active ? ' active' : '') + '" dir="ltr" role="radio" aria-checked="' + (active ? 'true' : 'false') + '" data-practice-bucket="' + escapeHtml(bucket) + '" style="' + style + '">' +
        escapeHtml(WAIT_BUCKET_LABELS[bucket]) + '</button>';
    }).join('');
    const platforms = platformsForCity(activeCity);
    const platformChips = platforms.map(function (platform) {
      const active = practiceState.platform === platform;
      return '<button type="button" class="platform-chip' + (active ? ' active' : '') + '" data-practice-platform="' + escapeHtml(platform) + '" style="' +
        getPlatformChipStyle(platform, active) + '">' + escapeHtml(platform) + '</button>';
    }).join('');
    const arrivalOn = practiceState.arrival;
    const canSubmit = Boolean(practiceState.bucket);
    practiceScreen.innerHTML =
      '<div class="app-scroll practice-scroll">' +
      '<div class="report-top-bar"><button type="button" class="back-btn" data-practice-back>' + prIcon('arrow', 16) + '<span>' + escapeHtml(t('common.back', 'Back')) + '</span></button></div>' +
      '<h2 class="practice-title">' + escapeHtml(t('practice.title', 'Practice report')) + '</h2>' +
      '<div class="practice-banner"><span class="practice-banner-icon">' + prIcon('school', 18) + '</span><span>' + escapeHtml(t('practice.banner', 'Practice mode: nothing is sent or saved, and no RadarPoints are added.')) + '</span></div>' +
      '<div class="details-gap"></div>' +
      '<div class="practice-venue"><span class="practice-venue-icon">' + prIcon('restaurant-outline', 20) + '</span>' +
      '<span class="practice-venue-text"><span class="practice-venue-name">' + escapeHtml(t('practice.venue.name', 'Example Pizza')) + '</span>' +
      '<span class="practice-venue-area">' + escapeHtml(t('practice.venue.area', 'Example Street')) + '</span></span></div>' +
      '<div class="details-gap"></div>' +
      '<div class="section-heading">' + prIcon('clock', 18) + '<span>' + escapeHtml(t('report.waitTime', 'Wait time (minutes)')) + '</span></div>' +
      '<div class="wait-grid" role="radiogroup" aria-label="' + escapeHtml(t('report.waitTime', 'Wait time (minutes)')) + '">' + waitTiles + '</div>' +
      (platforms.length
        ? '<div class="details-gap"></div>' +
          '<div class="section-heading">' + prIcon('phone', 18) + '<span>' + escapeHtml(t('report.deliveryApp', 'Delivery app (optional)')) + '</span></div>' +
          '<div class="platform-row">' + platformChips + '</div>'
        : '') +
      '<div class="details-gap"></div>' +
      '<button type="button" class="toggle-row' + (arrivalOn ? ' on' : '') + '" data-practice-arrival role="switch" aria-checked="' + (arrivalOn ? 'true' : 'false') + '">' +
      '<span class="toggle-copy">' +
      '<span class="toggle-title-row"><span style="color:#8FB5D7;">' + prIcon('restaurant-outline', 18) + '</span><span>' + escapeHtml(t('report.orderStartsOnArrival.title', 'Order starts after arrival')) + '</span></span>' +
      '<span class="toggle-subtitle">' + escapeHtml(t('report.orderStartsOnArrival.subtitle', 'Staff start preparing the order when you arrive.')) + '</span>' +
      '</span>' +
      '<span class="switch" aria-hidden="true"><span class="switch-track"><span class="switch-thumb"></span></span></span>' +
      '</button>' +
      '</div>' +
      // Docked at the bottom, as on the real Report wait screen (app 1.0.3 device test).
      '<div class="report-footer"><button type="button" class="report-submit-btn' + (canSubmit ? '' : ' disabled') + '" data-practice-submit' +
      (canSubmit ? '' : ' disabled aria-disabled="true"') + '>' + escapeHtml(t('practice.submit', 'Submit practice report')) + '</button></div>';

    practiceScreen.querySelector('[data-practice-back]').addEventListener('click', () => leavePractice(false));
    practiceScreen.querySelectorAll('[data-practice-bucket]').forEach((tile) => {
      tile.addEventListener('click', () => {
        practiceState.bucket = tile.getAttribute('data-practice-bucket');
        rerenderPractice('[data-practice-bucket="' + practiceState.bucket + '"]');
      });
    });
    practiceScreen.querySelectorAll('[data-practice-platform]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const value = chip.getAttribute('data-practice-platform');
        practiceState.platform = practiceState.platform === value ? '' : value;
        rerenderPractice('[data-practice-platform="' + value.replace(/"/g, '') + '"]');
      });
    });
    practiceScreen.querySelector('[data-practice-arrival]').addEventListener('click', () => {
      practiceState.arrival = !practiceState.arrival;
      rerenderPractice('[data-practice-arrival]');
    });
    practiceScreen.querySelector('[data-practice-submit]').addEventListener('click', () => {
      if (!practiceState.bucket) return;
      practiceState.complete = true;
      renderPractice();
      const next = practiceScreen.querySelector('[data-practice-continue]');
      if (next) next.focus({ preventScroll: true });
    });
  }

  // Redraw and keep the scroll position and keyboard focus.
  function rerenderPractice(focusSelector) {
    const scroller = practiceScreen.querySelector('.practice-scroll');
    const top = scroller ? scroller.scrollTop : 0;
    renderPractice();
    const again = practiceScreen.querySelector('.practice-scroll');
    if (again) again.scrollTop = top;
    const focusEl = focusSelector ? practiceScreen.querySelector(focusSelector) : null;
    if (focusEl) focusEl.focus({ preventScroll: true });
  }

  function showLocationIntro() {
    // App: the replay only shows the three slides, then goes back.
    if (tutorialReplay) {
      endTutorialReplay();
      return;
    }
    loadTutorialImages(locationIntroScreen);
    showScreen('location-intro');
    const next = locationIntroScreen.querySelector('[data-location-intro-next]');
    if (next && onboardingScreen.contains(document.activeElement)) next.focus({ preventScroll: true });
  }

  function finishTutorial() {
    onboardingActive = false;
    rememberTutorialSeen();
    showScreen('home');
    if (history.state && history.state.prPreview) history.replaceState(null, '');
    // App: Next on the location screen opens the real location prompt.
    requestLocation();
  }

  function setupTutorial() {
    if (tutorialListenersReady) return;
    tutorialListenersReady = true;
    onboardingScreen.querySelector('[data-onb-skip]').addEventListener('click', showLocationIntro);
    onboardingScreen.querySelector('[data-onb-next]').addEventListener('click', () => {
      if (onboardingIndex === ONBOARDING_SLIDES.length - 1) showLocationIntro();
      else goToOnboardingSlide(onboardingIndex + 1);
    });
    onboardingScreen.querySelectorAll('[data-onb-dot]').forEach((dot) => {
      dot.addEventListener('click', () => goToOnboardingSlide(Number(dot.getAttribute('data-onb-dot'))));
    });
    locationIntroScreen.querySelector('[data-location-intro-next]').addEventListener('click', finishTutorial);
    onboardingScreen.querySelector('[data-onb-practice]').addEventListener('click', () => openPractice('onboarding'));
    // Swipe between slides (app: 48px, mostly horizontal).
    const body = onboardingScreen.querySelector('[data-onb-body]');
    let start = null;
    body.addEventListener('pointerdown', (event) => {
      start = { x: event.clientX, y: event.clientY };
    });
    body.addEventListener('pointerup', (event) => {
      if (!start) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      start = null;
      const box = body.getBoundingClientRect();
      const scale = body.offsetWidth ? box.width / body.offsetWidth : 1;
      if (Math.abs(dx) / scale < 48 || Math.abs(dx) <= Math.abs(dy) * 1.2) return;
      goToOnboardingSlide(onboardingIndex + (dx < 0 ? 1 : -1));
    });
    body.addEventListener('pointercancel', () => { start = null; });
  }

  function startTutorial(replay) {
    tutorialReplay = Boolean(replay);
    onboardingActive = true;
    setupTutorial();
    loadTutorialImages(onboardingScreen);
    onboardingIndex = 0;
    renderOnboardingSlide();
    showScreen('onboarding');
  }

  // App 1.0.3: How it works ends with "View tutorial again" and "Try a practice report".
  if (options.tutorial) {
    rootFind('[data-how-buttons]').classList.remove('hidden');
    rootFind('[data-tutorial-replay]').addEventListener('click', () => {
      leaveHowItWorks();
      // Replaying never changes the saved first-visit flag.
      startTutorial(true);
      const next = onboardingScreen.querySelector('[data-onb-next]');
      if (next) next.focus({ preventScroll: true });
    });
    rootFind('[data-how-practice]').addEventListener('click', () => {
      leaveHowItWorks();
      openPractice('how');
    });
  }

  // A shared venue link goes straight to the venue. The tutorial stays unseen for next time.
  if (options.tutorial && !tutorialAlreadySeen() && !deepLinkVenueId) {
    onboardingActive = true;
    setupTutorial();
    loadTutorialImages(onboardingScreen);
    onboardingIndex = 0;
    renderOnboardingSlide();
    if (history.state && history.state.prPreview) history.replaceState(null, '');
    showScreen('onboarding');
  }

  applyStaticTranslations();
  (function startLanguage() {
    const phone = rootFind('.phone-screen');
    if (phone) {
      phone.setAttribute('lang', 'en');
      phone.setAttribute('dir', 'ltr');
    }
    const code = initialLanguage();
    // App: an automatic (device) choice is not saved; only a picked language is.
    if (code !== 'en') setLanguage(code, { persist: Boolean(readSavedLanguage()) });
  })();

  // ---- Sharing a pickup point (full live preview only) ----
  // Venues with their own share page (made by tools/venue-pages.js) get /v/<id>/, which shows
  // that venue's card in WhatsApp. Others get the direct live preview link, which still opens
  // the venue. The list is read once in the background when a pickup point is first opened,
  // so the share sheet still opens straight away.
  const SITE_ORIGIN = SITE.origin;
  let venuePageIds = null;
  function loadVenuePageIds() {
    if (venuePageIds || !options.deepLink) return;
    venuePageIds = new Set();
    fetch('/v/venues.json', { cache: 'no-cache' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (data && data.venues) Object.keys(data.venues).forEach((id) => venuePageIds.add(id));
      })
      .catch(() => {
        // Without the list, links use the direct live preview address.
      });
  }

  function venueShareUrl(venue) {
    if (venuePageIds && venuePageIds.has(venue.id)) return SITE_ORIGIN + '/v/' + venue.id + '/';
    return SITE_ORIGIN + '/app.html?city=' + encodeURIComponent(venue.city || activeCity) + '&venue=' + venue.id;
  }

  // App: shareVenueCard (HomeScreen.tsx), with the same translated messages. The app's
  // messages end with the homepage address; here it is replaced with the venue's own link.
  function venueShareMessage(venue) {
    const now = Date.now();
    const name = VD.getVenueDisplayName(venue, activeCity, venueStats);
    const area = String(VD.getVenueHomeLocationLabel(venue, venueStats, activeCity) || '').trim();
    const label = area ? name + ' \u00B7 ' + area : name;
    const reportMs = venue.lastReportAt ? new Date(venue.lastReportAt).getTime() : NaN;
    const minutes = Number.isFinite(reportMs) ? Math.max(0, Math.floor((now - reportMs) / 60000)) : null;
    let message;
    if (WC.isLocallyLiveWait(venue, now) && minutes !== null) {
      message = t('home.share.live', '{venue}\n{wait} wait \u00B7 reported {time}\nhttps://pickupradar.co.uk', {
        venue: label,
        wait: waitRangeLabel(venue.currentWaitMinutes),
        time: formatEvidenceTime(minutes),
      });
    } else {
      // As on the opened venue: no estimate next to a closed or tablet/server report.
      const status = venue.closedWarning || venue.systemDownWarning ? null : effectiveStatus(venue);
      message = status === 'fast'
        ? t('home.share.predictedFast', '{venue}\nEstimate: likely fast\nhttps://pickupradar.co.uk', { venue: label })
        : status === 'slow'
          ? t('home.share.predictedSlow', '{venue}\nEstimate: likely slow\nhttps://pickupradar.co.uk', { venue: label })
          : t('home.share.noData', '{venue}\nCheck the latest pickup wait\nhttps://pickupradar.co.uk', { venue: label });
    }
    const url = venueShareUrl(venue);
    const home = /https:\/\/pickupradar\.co\.uk\/?(?=\s*$)/;
    return home.test(message) ? message.replace(home, url) : message.replace(/\s+$/, '') + '\n' + url;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(() => true, () => copyTextFallback(text));
    }
    return Promise.resolve(copyTextFallback(text));
  }

  function copyTextFallback(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    area.remove();
    return ok;
  }

  let shareToastTimer = null;
  function showShareToast() {
    const screen = rootFind('.phone-screen');
    if (!screen) return;
    let toast = screen.querySelector('.share-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'share-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      screen.appendChild(toast);
    }
    toast.textContent = webText('share.copied');
    markWebLanguage(toast, 'share.copied');
    toast.classList.add('show');
    window.clearTimeout(shareToastTimer);
    shareToastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  // Read-only: sharing never sends a report, changes data or asks for location.
  function shareVenue(venue) {
    if (!venue) return;
    const text = venueShareMessage(venue);
    if (navigator.share) {
      navigator.share({ text: text }).catch((error) => {
        // Closing the share sheet is not an error. Anything else falls back to copying.
        if (!error || error.name !== 'AbortError') copyText(text).then((ok) => { if (ok) showShareToast(); });
      });
      return;
    }
    copyText(text).then((ok) => { if (ok) showShareToast(); });
  }

  function openDeepLinkVenue() {
    const id = deepLinkVenueId;
    deepLinkVenueId = null;
    if (!id) return;
    // Take the venue out of the address, so Back and reloading show the normal Home screen.
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('venue');
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    } catch (error) {
      // Ignore: the venue still opens.
    }
    // Inactive or unknown venues simply stay on Home with the latest list.
    if (!venueStats.some((item) => item.id === id)) return;
    openReportWait(id, 'home');
    // Bring the phone into view, below the sticky site header.
    try {
      const header = document.querySelector('[data-site-header]');
      const offset = header ? header.getBoundingClientRect().height + 8 : 0;
      const top = container.getBoundingClientRect().top + window.scrollY - offset;
      if (top > 0) window.scrollTo(0, top);
    } catch (error) {
      // Ignore: the venue is still open.
    }
  }

  (async function initPreview() {
    try {
      liveCities = await loadLiveCities();
      if (liveCities.length === 0) liveCities = [DEFAULT_CITY];
      activeCity = resolveActiveCity(liveCities);
      refreshCityWording();
      saveSelectedCity(activeCity);
      updateCityPill();
      if (options.resetOnLoad && !onboardingActive) resetPreviewHome();
      await loadCityData(activeCity);
      if (!onboardingActive) {
        if (options.resetOnLoad) resetPreviewHome();
        else if (history.state && history.state.prPreview) applyPreviewHistory(history.state);
        setupLocation();
        openDeepLinkVenue();
      }
      startLiveUpdates();
    } catch (error) {
      console.error(error);
      loadError = "Live data isn't available right now.";
      rootFind('[data-home-body]').innerHTML =
        '<div class="state-box"><strong>' + escapeHtml(t('startup.error.title', "Can't connect right now")) + '</strong><span>' +
        escapeHtml(t('startup.error.body', 'Check your internet connection and try again.')) +
        '</span><button type="button" class="retry-btn" data-retry>' + escapeHtml(t('startup.error.retry', 'Try again')) + '</button></div>';
      rootFind('[data-retry]').addEventListener('click', () => location.reload());
    }
  })();
}

window.mountPickupRadarPreview = mountPickupRadarPreview;
