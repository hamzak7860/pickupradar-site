// PickupRadar website: header, page language, and the back-to-top control.
// Page copy lives in SITE_TEXT below. English is the source. Other languages are
// optional files in i18n-web/site/, published with tools/web-translations.js.
// Labels shared with the app are read from i18n/<code>.json and are not translated again.
// The phone preview keeps its own language rendering and its own right-to-left layout.
(function () {
  var SITE_TEXT =
  /* SITE_TEXT_START */
  (function () {
    var text = {};
    function app(id, en, appKey, note) {
      text[id] = { en: en, app: appKey, note: note };
    }
    function line(id, en, note, extra) {
      var entry = { en: en, note: note };
      if (extra && extra.appSlots) entry.appSlots = extra.appSlots;
      if (extra && extra.domSlots) entry.domSlots = extra.domSlots;
      text[id] = entry;
    }
    var appLabel = 'App dictionary label. Do not translate it in the website file.';

    app('shared.term.reportWait', 'Report wait', 'home.reportWait', appLabel);
    app('shared.term.currentWait', 'Current wait', 'report.currentWait', appLabel);
    app('shared.term.likelyFast', 'Likely fast', 'home.likelyFast', appLabel);
    app('shared.term.likelySlow', 'Likely slow', 'home.likelySlow', appLabel);
    app('shared.term.radarPoints', 'RadarPoints', 'radar.balance', appLabel);
    app('shared.term.reportNeeded', 'Report needed', 'radar.earning.reportNeeded', appLabel);
    app('shared.term.reportProblem', 'Report a problem', 'problem.report', appLabel);
    app('shared.term.nearby', 'Nearby', 'home.tab.nearby', appLabel);
    app('shared.term.fast', 'Fast', 'home.tab.fast', appLabel);
    app('shared.term.slow', 'Slow', 'home.tab.slow', appLabel);
    app('shared.term.saved', 'Saved', 'home.tab.saved', appLabel);
    app('shared.term.search', 'Search pickup points', 'home.search', appLabel);
    app('shared.term.suggest', 'Suggest pickup point', 'missing.button', appLabel);
    app('shared.term.profile', 'Profile', 'radar.title', appLabel);
    app('shared.term.messages', 'Messages', 'radar.messages.title', appLabel);
    app('shared.term.deleteAccount', 'Delete account', 'radar.delete.protected.action', appLabel);
    app('shared.term.deleteProfile', 'Delete Radar profile', 'radar.delete.anonymous.action', appLabel);
    app('shared.term.settings', 'Settings', 'settings.title', appLabel);
    app('shared.term.alertStop', 'Stop notifying me', 'cityAlert.stop', appLabel);
    app('shared.term.alertRequestRow', "Can't find your city? Request it", 'cityAlert.requestRow', appLabel);
    app('shared.term.alertYourRequests', 'Your requests', 'cityAlert.yourRequests', appLabel);
    app('shared.term.alertRemove', 'Remove', 'cityAlert.remove', appLabel);
    app('shared.term.comingSoon', 'Coming soon', 'common.comingSoon', appLabel);
    app('shared.term.comingNext', 'Coming next', 'city.comingNext', appLabel);
    app('shared.term.notify', 'Notify me when live', 'cityAlert.notifyLine', appLabel);
    app('shared.term.how', 'How it works', 'home.help.howItWorks', appLabel);
    app('shared.term.support', 'Support', 'home.help.support', appLabel);
    app('shared.term.orderStartsOnArrival', 'Order starts after arrival', 'report.orderStartsOnArrival.title', appLabel);
    app('shared.term.reportRpPrompt', 'Report needed · +15 RP', 'home.reportRpPrompt', appLabel);
    app('shared.term.closedNow', 'Closed now', 'problem.closedNow', appLabel);
    app('shared.term.notReceiving', 'Not receiving orders', 'problem.notReceiving', appLabel);
    app('shared.term.waitReport', 'Valid wait report', 'radar.earning.waitReport', appLabel);
    app('shared.term.waitRp', '+10 RP', 'radar.earning.waitReportRp', appLabel);
    app('shared.term.neededRp', '+15 RP', 'radar.earning.reportNeededRp', appLabel);
    app('shared.term.firstRp', '+10 RP extra', 'radar.earning.firstBonusRp', appLabel);
    app('shared.term.approvedRp', '+20 RP', 'radar.earning.pickupPointApprovedRp', appLabel);
    app('shared.term.referralRp', '+50 RP', 'radar.earning.driverReferralRp', appLabel);
    app('shared.term.rewards', 'Rewards coming soon', 'radar.rewards.comingSoon', appLabel);
    app('shared.term.under5', '<5 min', 'wait.range.under5', appLabel);
    app('shared.term.fiveToTen', '5–10 min', 'wait.range.fiveToTen', appLabel);
    app('shared.term.tenToFifteen', '10–15 min', 'wait.range.tenToFifteen', appLabel);
    app('shared.term.fifteenPlus', '15+ min', 'wait.range.fifteenPlus', appLabel);
    app('shared.term.backToTop', 'Back to top', 'common.backToTop', appLabel);
    app('shared.term.example', 'Example', 'onboarding.example', appLabel);
    app('shared.term.sampleRestaurant', 'Restaurant', 'onboarding.sample.restaurant', appLabel);
    app('shared.term.sampleCafe', 'Café', 'onboarding.sample.cafe', appLabel);
    app('shared.term.sampleStore', 'Store', 'onboarding.sample.store', appLabel);
    app('shared.term.helpNextTitle', 'Help the next driver — they help you', 'onboarding.slide3.title', appLabel);
    app('shared.term.helpNextBody', 'Report your wait in seconds. Your report helps other drivers choose better pickups — and their reports help you on your next job. You earn RadarPoints for contributing.', 'onboarding.slide3.body', appLabel);
    app('shared.ui.language', 'Language', 'language.title', 'Accessible name and dialog title for the website language button. ' + appLabel);
    app('shared.ui.close', 'Close', 'common.close', appLabel);
    app('shared.ui.search', 'Search languages', 'language.search', appLabel);
    app('shared.ui.more', 'More languages', 'language.more', appLabel);
    app('shared.ui.active', 'Active', 'common.active', appLabel);
    app('shared.ui.noResults', 'No languages found', 'language.noResults', appLabel);

    line('shared.skip', 'Skip to content', 'Skip link at the start of every translated page. Not shown until it is focused.');
    line('shared.homeLabel', 'PickupRadar home', 'Accessible name for the PickupRadar logo link. Keep the name PickupRadar.');
    line('shared.navLabel', 'Site', 'Accessible name for the header navigation. Not shown on screen.');
    line('shared.nav.privacy', 'Privacy', 'Header and footer link to the privacy policy.');
    line('shared.nav.preview', 'Live preview', 'Header button and footer link to the live preview page.');
    line('shared.footer.app', 'App', 'Footer heading above the preview and how-it-works links.');
    line('shared.footer.help', 'Help', 'Footer heading above support and the email address.');
    line('shared.footer.legal', 'Legal', 'Footer heading above privacy and delete account. Do not change the legal pages.');
    line('shared.tagline', 'Know the wait before you go.', 'Homepage heading and the short line under the footer logo.');
    line('shared.footer.copyright', '© 2026 PickupRadar. Independent and not affiliated with Uber Eats, Deliveroo or Just Eat.', 'Footer copyright line. Keep PickupRadar, Uber Eats, Deliveroo, Just Eat and 2026.');
    line('shared.scale.aria', 'Wait ranges', 'Accessible name for the four wait-range examples. Not shown on screen.');
    line('shared.scale.quick', 'Quick', 'Caption under the shortest wait range.');
    line('shared.scale.short', 'Short wait', 'Caption under the 5–10 minute range.');
    line('shared.scale.long', 'Long wait', 'Caption under the 10–15 minute range.');
    line('shared.scale.veryLong', 'Very long wait', 'Caption under the 15+ minute range.');
    line('shared.scale.estimate', 'No recent reports? PickupRadar may show {likelyFast} or {likelySlow}:', 'Line above the Likely fast and Likely slow examples. {likelyFast} and {likelySlow} are the app labels.', { appSlots: { likelyFast: 'home.likelyFast', likelySlow: 'home.likelySlow' } });

    line('home.meta.title', 'PickupRadar (Pickup Radar): pickup wait times for delivery drivers in the UK', 'Browser title and social title for the homepage. Keep both PickupRadar and Pickup Radar.');
    line('home.meta.description', 'See how long drivers wait at restaurants and shops before you go in. For Uber Eats, Deliveroo and Just Eat drivers in the UK. No sign-up needed.', 'Homepage description for search and social cards. Keep Uber Eats, Deliveroo and Just Eat.');
    line('home.meta.imageAlt', 'PickupRadar. Know the wait before you go.', 'Description of the homepage share image. Keep PickupRadar.');
    line('home.hero.lede', 'Do you deliver for Uber Eats, Deliveroo or Just Eat? See recent pickup waits at restaurants and shops. Avoid long waits. Tap {reportWait} and earn {radarPoints}. No sign-up needed.', 'Homepage introduction. Keep the delivery-app names. {reportWait} and {radarPoints} are the app labels.', { appSlots: { reportWait: 'home.reportWait', radarPoints: 'radar.balance' } });
    line('home.hero.try', 'Try it with real data', 'Button that jumps to the live preview on the homepage.');
    line('home.hero.availability', 'Availability', 'Accessible name for the Milton Keynes and app-status notes. Not shown on screen.');
    line('home.hero.cities', 'Now in Milton Keynes. London is next.', 'Homepage status line and the cities heading. Keep the city names Milton Keynes and London.');
    line('home.hero.apps', 'The iPhone and Android apps are coming soon.', 'Homepage note under the city status. Do not say the apps can be downloaded.');
    line('home.example.aria', 'Example PickupRadar Home screen with the {nearby} tab open, showing pickup points coloured by their wait', 'Accessible description of the example phone picture. British spelling. {nearby} is the app label.', { appSlots: { nearby: 'home.tab.nearby' } });
    line('home.example.banner', 'Example screen: sample waits, not live driver reports', 'Banner on the example phone. These waits are samples.');
    line('home.example.sampleWait', 'Sample wait', 'Label on example cards that show a sample wait time.');
    line('home.example.sampleEstimate', 'Sample estimate', 'Label on the example card that shows an estimate.');
    line('home.example.evidence', '1 report · 4m ago', 'Sample evidence chip. Keep the digit 1, the digit 4 and the · character.');
    line('home.example.caption', 'Example screen. These are sample wait times, not live reports. {live} with real data.', 'Caption under the example phone. {live} is the link text.', { domSlots: ['live'] });
    line('home.example.live', 'Try the live preview', 'Link under the example phone. It jumps to the live preview on this page.');
    line('home.try.tabLead', 'Pick a tab.', 'Bold start of the first preview instruction.');
    line('home.try.tab', '{lead} Use {nearby} to find pickup points close to you when location is on. Use {fast} and {slow} to check waits and estimates.', 'First preview instruction. {lead} stays bold. The other placeholders are app labels.', { appSlots: { nearby: 'home.tab.nearby', fast: 'home.tab.fast', slow: 'home.tab.slow' }, domSlots: ['lead'] });
    line('home.try.searchLead', 'Search pickup points.', 'Bold start of the second preview instruction. Same words as the app search label, with a full stop.');
    line('home.try.search', '{lead} Try a name, area or postcode, like KFC or Bletchley.', 'Second preview instruction. {lead} stays bold. Keep KFC and Bletchley.', { domSlots: ['lead'] });
    line('home.try.openLead', 'Open a pickup point.', 'Bold start of the third preview instruction.');
    line('home.try.open', '{lead} The {reportWait} screen opens. Choose a wait time. Nothing is sent.', 'Third preview instruction. {lead} stays bold. {reportWait} is the app label.', { appSlots: { reportWait: 'home.reportWait' }, domSlots: ['lead'] });
    line('home.signals.title', 'What you can see before you go in', 'Heading for the section that explains the labels on a pickup point.');
    line('home.signals.intro', 'You see the same labels in the app. Drivers report them, not the delivery apps.', 'Introduction under that heading.');
    line('home.signals.current.body', 'Drivers choose a wait time. You see the current wait and how many drivers reported it in the last 2 hours.', 'Explains the current-wait label. Use the same idea as the app label Current wait.');
    line('home.signals.likely.title', '{likelyFast} and {likelySlow}', 'Heading for the estimate labels. Both placeholders are app labels.', { appSlots: { likelyFast: 'home.likelyFast', likelySlow: 'home.likelySlow' } });
    line('home.signals.likely.body', 'Shown only when there are no recent reports. These are estimates, not live reports.', 'Explains Likely fast and Likely slow.');
    line('home.signals.closed.pill', 'Reported closed recently', 'Sample pill for a recent closure report. It is not the same as the app label Closed now.');
    line('home.signals.closed.title', '{closedNow} or {notReceiving}', 'Heading for closure labels. Both placeholders are app labels.', { appSlots: { closedNow: 'problem.closedNow', notReceiving: 'problem.notReceiving' } });
    line('home.signals.closed.body', 'Drivers tap {reportProblem} to report this. You see their report before you drive there.', 'Explains closure reports. {reportProblem} is the app label.', { appSlots: { reportProblem: 'problem.report' } });
    line('home.signals.missing.title', 'Missing or wrong pickup points', 'Heading for suggesting or correcting a pickup point. Also used on the support page.');
    line('home.how.intro', 'Three easy steps. Reporting takes a few seconds.', 'Introduction under How it works.');
    line('home.how.step1.title', 'Open the app', 'First step heading.');
    line('home.how.step1.body', 'No password. The app gives you a Radar profile automatically. You don\'t need to sign up.', 'First step. Radar profile is the app\'s name for the profile.');
    line('home.how.step2.title', 'Check before you go in', 'Second step heading.');
    line('home.how.step2.body', 'Find the pickup point. See the current wait, or {likelyFast} or {likelySlow} if there are no recent reports.', 'Second step. {likelyFast} and {likelySlow} are the app labels.', { appSlots: { likelyFast: 'home.likelyFast', likelySlow: 'home.likelySlow' } });
    line('home.how.step3.title', 'Report your wait', 'Third step heading.');
    line('home.how.step3.body', 'After you collect the order, tap {reportWait}. It takes seconds. Your report helps other drivers, and you earn {radarPoints}.', 'Third step. {reportWait} and {radarPoints} are the app labels.', { appSlots: { reportWait: 'home.reportWait', radarPoints: 'radar.balance' } });
    line('home.points.title', 'Earn {radarPoints}', 'RadarPoints section heading. {radarPoints} is the app label.', { appSlots: { radarPoints: 'radar.balance' } });
    line('home.points.noteSoon', 'Rewards coming soon.', 'Bold note. Same words as the app phrase Rewards coming soon, with a full stop.');
    line('home.points.note', '{soon} You can\'t redeem {radarPoints} yet.', 'Note under the points explanation. {soon} stays bold. {radarPoints} is the app label.', { appSlots: { radarPoints: 'radar.balance' }, domSlots: ['soon'] });
    line('home.points.aria', 'How to earn {radarPoints}', 'Accessible name for the points table. {radarPoints} is the app label.', { appSlots: { radarPoints: 'radar.balance' } });
    line('home.points.neededLine', '{reportNeeded}{help}', 'Report needed row. {reportNeeded} is the app label. {help} is the smaller explanation.', { appSlots: { reportNeeded: 'radar.earning.reportNeeded' }, domSlots: ['help'] });
    line('home.points.neededHelp', 'An eligible pickup point near you with no recent wait and no {likelyFast} or {likelySlow}. You earn 15 RP for the report instead of 10.', 'Smaller explanation under Report needed. {likelyFast} and {likelySlow} are the app labels. Keep 15 and 10.', { appSlots: { likelyFast: 'home.likelyFast', likelySlow: 'home.likelySlow' } });
    line('home.cities.body', 'These are the UK cities in the app. Can\'t find your city? Request it in the app. Or tap {notify} on a {comingSoon} city. We\'ll email you when it\'s live.', 'Text beside the city list. {notify} and {comingSoon} are app labels. Do not translate the city names in the list.', { appSlots: { notify: 'cityAlert.notifyLine', comingSoon: 'common.comingSoon' } });
    line('home.cities.live', 'Live now', 'Heading for cities where PickupRadar is available.');
    line('home.trust.title', 'Not part of any delivery app', 'Heading for the independence section.');
    line('home.trust.body', 'PickupRadar is independent. It is not part of Uber Eats, Deliveroo, Just Eat or any other delivery app. It never uses your accounts with them.', 'Explains that PickupRadar is independent. Keep the delivery-app names and PickupRadar.');
    line('home.trust.privacy', 'Read the privacy policy', 'Link to the English privacy policy.');
    line('home.trust.loginLead', 'No delivery app logins.', 'Bold start of the first trust point.');
    line('home.trust.login', '{lead} We never ask for your Uber Eats, Deliveroo or Just Eat username or password.', 'First trust point. {lead} stays bold. Keep the delivery-app names.', { domSlots: ['lead'] });
    line('home.trust.detailsLead', 'No customer or order details.', 'Bold start of the second trust point.');
    line('home.trust.details', '{lead} No names, addresses or order numbers.', 'Second trust point. {lead} stays bold.', { domSlots: ['lead'] });
    line('home.faq.title', 'Questions from drivers', 'Frequently asked questions heading.');
    line('home.faq.account.q', 'Do I need an account?', 'FAQ question.');
    line('home.faq.account.a', 'No. The app gives you a Radar profile automatically. You can report waits straight away. To protect your {radarPoints}, add your email later. No password needed. The app emails you a 6-digit code.', 'FAQ answer. {radarPoints} is the app label.', { appSlots: { radarPoints: 'radar.balance' } });
    line('home.faq.download.q', 'When can I download the app?', 'FAQ question. Do not say the app can be downloaded today.');
    line('home.faq.download.a', 'The iPhone and Android apps are coming soon. For now, the {preview} shows real Milton Keynes pickup points and waits.', 'FAQ answer. {preview} is the link. Keep Milton Keynes. Do not say the apps are in the stores.', { domSlots: ['preview'] });
    line('home.faq.download.link', 'live preview', 'Link text inside the download answer. It opens the live preview page.');
    line('home.faq.track.q', 'Does it track my location?', 'FAQ question.');
    line('home.faq.track.a', 'No background tracking. The app uses your location while you use it, to show nearby pickup points and check you are at a pickup point when reporting. The website asks for location only when you choose to use it. Read the {privacy} for more.', 'FAQ answer. {privacy} is the link to the English privacy policy.', { domSlots: ['privacy'] });
    line('home.faq.track.privacy', 'privacy policy', 'Link text to the English privacy policy.');
    line('home.closer.cta', 'Open the live preview', 'Closing button. It opens the live preview page.');

    line('app.meta.title', 'Live app preview — PickupRadar', 'Browser title and social title for the live preview page. Keep PickupRadar.');
    line('app.meta.description', 'Try the PickupRadar app with real Milton Keynes data. Look around, search for pickup points and see the report screen.', 'Description for the live preview page. Keep PickupRadar and Milton Keynes.');
    line('app.hero.lede', 'This is PickupRadar with real Milton Keynes data. Look around. Search for a pickup point and open it. Nothing you tap here is sent. You can only report in the mobile app.', 'Introduction on the live preview page. Keep PickupRadar and Milton Keynes.');
    line('app.preview.aria', 'Full PickupRadar app preview with real Milton Keynes data', 'Accessible name for the full phone preview. Keep PickupRadar and Milton Keynes.');

    line('support.meta.title', 'Support — PickupRadar', 'Browser title for the support page. Keep PickupRadar.');
    line('support.meta.description', 'Get help with PickupRadar: contact support, report a pickup point problem, and find answers about your Radar profile, {radarPoints} and deleting your account.', 'Description for the support page. Keep PickupRadar. {radarPoints} is the app label.', { appSlots: { radarPoints: 'radar.balance' } });
    line('support.hero.lede', 'Need help? Email us about the app, a pickup point, your {radarPoints} or your privacy.', 'Support page introduction. {radarPoints} is the app label.', { appSlots: { radarPoints: 'radar.balance' } });
    line('support.contact.aria', 'Contact', 'Accessible name for the contact cards. Not shown on screen.');
    line('support.contact.title', 'Contact support', 'Heading on the contact card.');
    line('support.contact.body', 'Email us for help, ideas, pickup point problems or privacy questions:', 'Line above the support email address. Do not translate the email address.');
    line('support.address.title', 'Business correspondence address', 'Heading above the postal address. Do not translate the address lines.');
    line('support.address.note', 'For letters only. Email is the fastest way to reach us.', 'Note under the postal-address heading.');
    line('support.include.title', 'What to include', 'Heading for the list of details to send with a problem report.');
    line('support.include.body', 'If you report a problem, please tell us:', 'Line above that list.');
    line('support.include.name', 'The pickup point name', 'First detail to include.');
    line('support.include.area', 'The area or postcode, if you know it', 'Second detail to include.');
    line('support.include.wrong', 'What went wrong', 'Third detail to include.');
    line('support.include.phone', 'Your phone model, if the app has a problem', 'Fourth detail to include.');
    line('support.topics.title', 'Common questions', 'Heading for the support topics.');
    line('support.topics.profile.title', 'Radar profile and email', 'Support topic heading.');
    line('support.topics.profile.body', 'The app gives you a Radar profile automatically. You do not need to log in to use PickupRadar or earn {radarPoints}. Adding your email is optional. It protects your {radarPoints} if you change or reset your phone. No password needed. The app emails you a 6-digit code.', 'Support topic. Keep PickupRadar. {radarPoints} is the app label and appears twice.', { appSlots: { radarPoints: 'radar.balance' } });
    line('support.topics.points.title', '{radarPoints} and referrals', 'Support topic heading. {radarPoints} is the app label.', { appSlots: { radarPoints: 'radar.balance' } });
    line('support.topics.points.body', 'You earn {radarPoints} for valid wait reports ({waitRp}, or {neededRp} when it says {reportNeeded}), a first report bonus ({firstRp}) and pickup points we approve ({approvedRp}). You can invite a driver from {profile}. You both need protected Radar accounts (add your email). Your friend enters your code before their first valid wait report. When your friend makes 3 valid wait reports, on at least 2 different days (UTC time), at 2 different pickup points, you each earn {referralRp}. {rewards} You can\'t redeem {radarPoints} yet.', 'Support topic with the points rules. Every placeholder is an app label. {radarPoints} appears twice. Keep 3, 2 and UTC.', { appSlots: { radarPoints: 'radar.balance', waitRp: 'radar.earning.waitReportRp', neededRp: 'radar.earning.reportNeededRp', reportNeeded: 'radar.earning.reportNeeded', firstRp: 'radar.earning.firstBonusRp', approvedRp: 'radar.earning.pickupPointApprovedRp', profile: 'radar.title', referralRp: 'radar.earning.driverReferralRp', rewards: 'radar.rewards.comingSoon' } });
    line('support.topics.messages.title', 'Driver messages', 'Support topic heading.');
    line('support.topics.messages.body', '{profile} has {messages}: announcements, alerts and personal messages for your city or Radar profile. Old or removed messages may no longer appear.', 'Support topic. {profile} and {messages} are app labels.', { appSlots: { profile: 'radar.title', messages: 'radar.messages.title' } });
    line('support.topics.delete.title', 'Delete your account', 'Support topic heading.');
    line('support.topics.delete.body', 'Delete your account in the app: {profile} → {deleteAccount}. Or email {email}. If you did not add an email, the app shows {deleteProfile} instead. See the {page} page for the steps.', 'Support topic. Keep the arrow → and the email address. {profile}, {deleteAccount} and {deleteProfile} are app labels. {email} and {page} stay links.', { appSlots: { profile: 'radar.title', deleteAccount: 'radar.delete.protected.action', deleteProfile: 'radar.delete.anonymous.action' }, domSlots: ['email', 'page'] });
    line('support.topics.missing.body', 'Is a pickup point missing? Tap {suggest} in the app. Is one wrong? Tap {reportProblem}. Or email us and we will check it.', 'Support topic. {suggest} and {reportProblem} are app labels.', { appSlots: { suggest: 'missing.button', reportProblem: 'problem.report' } });
    line('support.topics.delivery.title', 'Your delivery app accounts', 'Support topic heading.');
    line('support.topics.delivery.body', 'PickupRadar does not connect to your Uber Eats, Deliveroo, Just Eat or other delivery app accounts. We never ask for your delivery app logins, passwords, account details, customer details or order details. Drivers only share pickup reports, like wait times and pickup point problems.', 'Support topic. Keep PickupRadar, Uber Eats, Deliveroo and Just Eat.');
    line('support.closer.title', 'Try PickupRadar before the app launches.', 'Closing heading on the support page. Keep PickupRadar.');
    line('support.closer.body', 'The live preview shows real Milton Keynes pickup points and waits. Reporting and {radarPoints} are only in the mobile app.', 'Closing text. Keep Milton Keynes. {radarPoints} is the app label.', { appSlots: { radarPoints: 'radar.balance' } });

    line('notfound.meta.title', 'Page not found — PickupRadar', 'Browser title for the not-found page. Keep PickupRadar.');
    line('notfound.meta.description', 'That page is not on the PickupRadar website.', 'Description for the not-found page. Keep PickupRadar.');
    line('notfound.title', 'This page is off the radar.', 'Heading on the not-found page.');
    line('notfound.body', 'That address isn\'t on the PickupRadar website. These pages are:', 'Text on the not-found page. Keep PickupRadar.');
    line('notfound.home', 'Home', 'Button back to the homepage.');
    // Privacy policy and delete-account pages (privacy.html, delete-account.html). The delete
    // page is fully translated. On the privacy page only the title, headings, summary and the
    // notice are translated; the detailed policy stays in English, which is the official version.
    app('shared.term.deletePermanently', 'Delete permanently', 'radar.delete.confirm', appLabel);
    line('legal.toc.title', 'On this page', 'Heading above the list of sections on the privacy and delete-account pages.');
    line('legal.updated', 'Last updated: {date}', 'Date line under the page title. {date} is the date, written by the browser in the page language.', { domSlots: ['date'] });
    line('legal.privacyPolicy', 'Privacy Policy', 'Title of the privacy policy page and links to it.');
    line('privacy.meta.title', 'Privacy Policy — PickupRadar', 'Browser title of the privacy policy page. Keep PickupRadar.');
    line('privacy.meta.description', 'Privacy Policy for PickupRadar.', 'Search description of the privacy policy page. Keep PickupRadar.');
    line('privacy.toc.aria', 'Privacy policy sections', 'Accessible name for the list of sections. Not shown on screen.');
    line('privacy.notice', 'The summary and section headings are translated. The full privacy policy is in English, which is the official version.', 'Notice at the top of the privacy policy, shown only in translated languages. Say clearly that the English text is the official version.');
    line('privacy.h.summary', 'Summary', 'Privacy policy section heading.');
    line('privacy.h.who', 'Who we are', 'Privacy policy section heading.');
    line('privacy.h.collect', 'Information we collect and how we use it', 'Privacy policy section heading.');
    line('privacy.h.dontAsk', 'What we don’t ask for', 'Privacy policy section heading.');
    line('privacy.h.legalBases', 'Our legal bases (UK)', 'Privacy policy section heading. UK is the United Kingdom (UK data protection law).');
    line('privacy.h.share', 'Who we share information with', 'Privacy policy section heading.');
    line('privacy.h.transfers', 'International transfers', 'Privacy policy section heading (personal data sent to other countries).');
    line('privacy.h.retention', 'How long we keep information', 'Privacy policy section heading.');
    line('privacy.h.rights', 'Your choices and rights', 'Privacy policy section heading (privacy rights).');
    line('privacy.h.security', 'Security', 'Privacy policy section heading.');
    line('privacy.h.children', 'Children', 'Privacy policy section heading.');
    line('privacy.h.changes', 'Changes to this policy', 'Privacy policy section heading.');
    line('privacy.h.contact', 'Contact', 'Privacy policy section heading.');
    line('privacy.sum.what', 'PickupRadar helps delivery drivers see and report pickup wait times and venue problems.', 'Privacy summary point. Keep PickupRadar. Translate the meaning exactly.');
    line('privacy.sum.account', 'You can browse without creating an account. The app creates an anonymous Radar profile for your phone, and an email account is optional.', 'Privacy summary point. Keep Radar as a name. Translate the meaning exactly.');
    line('privacy.sum.location', 'If you allow location, the app uses it while you are using it: to sort nearby pickup points, detect your city and check that you are at a venue when you submit a live report. We do not save your location with your reports. With live wait reports we also save how accurate your phone’s location was (as a range) and, on Android, whether your phone marked it as simulated. These do not show where you were.', 'Privacy summary point. Translate the meaning exactly: location is used only while the app is in use and is not saved with reports; with live wait reports only an accuracy range and (on Android) whether the phone marked the location as simulated are saved, and these do not show where the driver was.');
    line('privacy.sum.saved', 'Your saved pickup points stay on your phone.', 'Privacy summary point.');
    line('privacy.sum.activity', 'If you choose to allow usage statistics in the app, our server keeps a simple record of the days your phone uses the app and a few app details, so we can count how many drivers use PickupRadar and whether they come back. The details include the city selected in the app, which may be the nearest city where PickupRadar is live, found using your location, so they show roughly where you use the app, but never your exact location or GPS coordinates. You can switch usage statistics off at any time in the app.', 'Privacy summary point. Keep PickupRadar and GPS. Translate the meaning exactly: only if the driver allows usage statistics in the app, the server records which days the phone uses the app and a few app details, to count users and returning users; the details include the city selected in the app, which may be the nearest live city found from the phone\'s location, so they show roughly where the app is used; never the exact location or GPS coordinates; usage statistics can be switched off at any time in the app.');
    line('privacy.sum.noSale', 'We do not sell your personal information, and PickupRadar contains no advertising or third-party analytics trackers.', 'Privacy summary point. Keep PickupRadar. Translate the meaning exactly: we do not sell personal information; the app has no advertising and no analytics trackers from other companies (third parties).');
    line('privacy.sum.delete', 'You can delete your Radar profile or account in the app, or ask us by email. See {link}.', 'Privacy summary point. {link} is the link to the delete-account page.', { domSlots: ['link'] });
    line('delete.meta.title', 'Delete your account or data — PickupRadar', 'Browser title of the delete-account page. Keep PickupRadar.');
    line('delete.meta.description', 'How to delete your PickupRadar account, Radar profile and associated data, including without the app.', 'Search description of the delete-account page. Keep PickupRadar and Radar.');
    line('delete.toc.aria', 'Delete account sections', 'Accessible name for the list of sections. Not shown on screen.');
    line('delete.h1', 'Delete your account or data', 'Title of the delete-account page, also used as a link to it.');
    line('delete.lead', 'This page explains how to delete your PickupRadar account, your Radar profile and the data linked to them, including if you no longer have the app. PickupRadar is developed by Hamza Khan.', 'Introduction. Keep PickupRadar, Radar and the name Hamza Khan.');
    line('delete.app.title', 'Delete in the app (quickest)', 'Section heading.');
    line('delete.app.step1', 'Open PickupRadar.', 'Step 1.');
    line('delete.app.step2', 'Tap {profile} at the bottom of the Home screen.', 'Step 2. {profile} is the app button name, shown in bold.', { domSlots: ['profile'] });
    line('delete.app.step3', 'Scroll down and tap {deleteAccount} if you protected your RadarPoints with your email, or {deleteProfile} if you did not.', 'Step 3. {deleteAccount} and {deleteProfile} are the app button names, shown in bold. Keep RadarPoints.', { domSlots: ['deleteAccount', 'deleteProfile'] });
    line('delete.app.step4', 'Tap {confirm} to confirm.', 'Step 4. {confirm} is the app button name, shown in bold.', { domSlots: ['confirm'] });
    line('delete.app.after', 'Deletion starts straight away. Afterwards, the app starts a new anonymous Radar profile on your phone.', 'Text after the steps. Keep Radar.');
    line('delete.email.title', 'Ask us to delete your email account', 'Section heading.');
    line('delete.email.intro', 'If you protected your RadarPoints with your email address and cannot use the app:', 'Introduction to the email steps. Keep RadarPoints.');
    line('delete.email.step1', 'Email {email} {from}, with the subject “{subject}”.', 'Email step. {email} is the support address, {from} is the bold phrase, {subject} is the email subject and stays in English. Use the quotation marks of your language.', { domSlots: ['email', 'from', 'subject'] });
    line('delete.email.from', 'from the email address on your PickupRadar account', 'Bold phrase inside the email step: send the email from the account’s own address. Keep PickupRadar.');
    line('delete.email.step2', 'We will reply to that address to confirm the request before deleting anything.', 'Email step.');
    line('delete.email.other', 'If you write from a different address, we will need to confirm that you control the account’s email address. We will never ask for a password or for a sign-in code. Do not send us your code.', 'Security warning. Translate the meaning exactly: we never ask for a password or code.');
    line('delete.anon.title', 'Anonymous Radar profiles', 'Section heading. Keep Radar.');
    line('delete.anon.p1', 'If you never added an email address, your Radar profile is linked only to a random ID stored in the app on your phone. The easiest way to delete it is in the app, using the steps above.', 'Keep Radar.');
    line('delete.anon.p2', 'Deleting the app removes that ID from your phone, but it does {not} delete the records on our servers.', '{not} is the word "not" in bold. If your language needs the negative elsewhere, keep {not} on the word that makes the sentence negative.', { domSlots: ['not'] });
    line('delete.anon.not', 'not', 'The bold negative word inside the sentence about deleting the app.');
    line('delete.anon.p3', 'Ownership of an anonymous profile can only be proven from the phone it was created on, using the random ID and secret code stored in the app. Details such as a Radar name, a city or the dates you used the app can’t prove that a profile is yours, because other people could know them. So if you no longer have the app, we may not be able to delete an anonymous profile. You can still email {email} and we will explain what we can do.', '{email} is the support address. Keep Radar. Translate the meaning exactly.', { domSlots: ['email'] });
    line('delete.alerts.title', 'City launch alert emails', 'Section heading.');
    line('delete.alerts.body', 'You can withdraw a launch alert in the app, or email us from the address you signed up with and we will delete the sign-ups for that address. Launch-alert emails are also deleted automatically, as explained in our {privacy}.', '{privacy} is the link to the privacy policy.', { domSlots: ['privacy'] });
    line('delete.data.title', 'Delete data without deleting your account', 'Section heading. Google Play links to this section.');
    line('delete.data.intro', 'You can delete some of your data and keep your Radar profile, RadarPoints and account.', 'Keep Radar and RadarPoints.');
    line('delete.data.statsTitle', 'Usage statistics', 'Sub-heading. Use exactly the app’s name for the Usage statistics switch in Settings.');
    line('delete.data.statsStep', 'In the app, tap {profile} at the bottom of the Home screen, then under {settings} switch off {usageStats}.', '{profile} and {settings} are app labels in bold. {usageStats} is the switch name in bold.', { domSlots: ['profile', 'settings', 'usageStats'] });
    line('delete.data.statsEffect', 'This deletes the usage statistics already recorded for your phone and stops any further collection. If your phone is offline, they are deleted as soon as it is back online.', 'Translate the meaning exactly: existing data is deleted and collection stops.');
    line('delete.data.statsKept', 'Your Radar profile, RadarPoints and the rest of the app are not affected. We keep only a minimal note that you switched usage statistics off (a choice number and nothing else), so that your choice is respected.', 'Keep Radar and RadarPoints. Translate the meaning exactly.');
    line('delete.data.alertsStep', 'To stop a city launch alert, use the cancel link in any alert email. Or, in the app, tap the city you signed up for and tap {stop}. For a city you requested, tap {requestRow}, then tap {remove} next to it under {yourRequests}. You can also email {email} from the address you signed up with.', '{stop}, {requestRow}, {remove} and {yourRequests} are app labels in bold. {email} is the support address.', { domSlots: ['stop', 'requestRow', 'remove', 'yourRequests', 'email'] });
    line('delete.data.alertsEffect', 'Cancelling deletes your sign-up straight away: your email address, the city and the details of your request, together with the records of alert emails sent for it. A short record used to limit repeated sign-ups may be kept for up to 48 hours. Your Radar profile and RadarPoints are not affected.', 'Keep the number 48. Keep Radar and RadarPoints. Translate the meaning exactly.');
    line('delete.deleted.title', 'What is deleted', 'Section heading.');
    line('delete.deleted.profile', 'Your Radar profile, Radar name, RadarPoints and contribution history', 'List item. Keep Radar and RadarPoints.');
    line('delete.deleted.email', 'Your email sign-in, if you had an email account', 'List item.');
    line('delete.deleted.links', 'The links between your phone’s device ID and your profile', 'List item.');
    line('delete.deleted.referrals', 'Your referral codes, and your read or dismissed status for in-app messages', 'List item.');
    line('delete.deleted.alerts', 'City launch alert sign-ups linked to your profile or phone', 'List item.');
    line('delete.deleted.notes', 'Notes on the problem reports, status reports and venue suggestions linked to your profile', 'List item.');
    line('delete.deleted.usageStats', 'Your usage statistics, if you allowed them', 'List item: the optional usage statistics from the app.');
    line('delete.kept.title', 'What may be kept', 'Section heading.');
    line('delete.kept.reports', '{lead}, such as wait times, venue status reports and tags, and venue suggestions: the device ID on the records linked to your profile is replaced with a random value, so they are no longer connected to your profile in our database. They still contain details such as the venue and time, so they are de-identified rather than fully anonymous. They may be kept so they can still help other drivers.', '{lead} is the bold start. Translate the meaning exactly: de-identified, not fully anonymous.', { domSlots: ['lead'] });
    line('delete.kept.reportsLead', 'Past reports', 'Bold start of the list item.');
    line('delete.kept.referrals', '{lead} that involved you, without your profile.', '{lead} is the bold start.', { domSlots: ['lead'] });
    line('delete.kept.referralsLead', 'Referral records', 'Bold start of the list item.');
    line('delete.kept.receipt', '{lead} for email accounts (an internal account reference, the device ID, a one-way scrambled copy of the phone’s secret code and dates), so the deletion can be completed safely and shown to have happened.', '{lead} is the bold start. Translate the meaning exactly.', { domSlots: ['lead'] });
    line('delete.kept.receiptLead', 'A minimal deletion record', 'Bold start of the list item.');
    line('delete.kept.limits', '{lead}: a short record of when your phone sent each report, using a one-way scrambled copy of its device ID. It is deleted automatically within 48 hours.', '{lead} is the bold start. Keep the number 48. Translate the meaning exactly.', { domSlots: ['lead'] });
    line('delete.kept.limitsLead', 'Reporting limits', 'Bold start of the list item.');
    line('delete.kept.pauses', '{lead}: if reporting from your phone was paused, a record of the pause (a one-way scrambled copy of the device ID, the dates and the reason), kept while the pause is active and for 12 months after it ends.', '{lead} is the bold start. Keep the number 12. Translate the meaning exactly.', { domSlots: ['lead'] });
    line('delete.kept.pausesLead', 'Reporting pauses', 'Bold start of the list item.');
    line('delete.kept.referralKey', '{lead}: if your phone joined through a referral or sent a wait report, a one-way scrambled copy of its device ID, with no other details, kept for 12 months so the same phone cannot earn referral rewards again.', '{lead} is the bold start. Keep the number 12. Translate the meaning exactly.', { domSlots: ['lead'] });
    line('delete.kept.referralKeyLead', 'Referral protection', 'Bold start of the list item.');
    line('delete.kept.backups', '{lead}: our database provider keeps daily backups for 7 days, so deleted information can stay in a backup for up to 7 days.', '{lead} is the bold start. Keep the number 7.', { domSlots: ['lead'] });
    line('delete.kept.backupsLead', 'Backups', 'Bold start of the list item.');
    line('delete.kept.support', '{lead} about your request, for as long as we need them to deal with it.', '{lead} is the bold start.', { domSlots: ['lead'] });
    line('delete.kept.supportLead', 'Support emails', 'Bold start of the list item.');
    line('delete.kept.more', 'See our {privacy} for full details of how long we keep information and your other rights.', '{privacy} is the link to the privacy policy.', { domSlots: ['privacy'] });
    line('region.label', 'Region', 'Label before the UK and International website links in the footer. Also the accessible name of the region suggestion bar.');
    line('region.uk', 'UK', 'Short name of the UK website (pickupradar.co.uk) in the footer region links. Means the United Kingdom.');
    line('region.intl', 'International', 'Short name of the international website (pickupradar.com) in the footer region links.');
    line('region.toUk.title', 'Delivering in the UK?', 'Suggestion bar on pickupradar.com shown to visitors whose device is on UK time.');
    line('region.toUk.action', 'Switch to UK website', 'Button in the suggestion bar. Opens pickupradar.co.uk.');
    line('region.toIntl.title', 'Delivering outside the UK?', 'Suggestion bar on pickupradar.co.uk shown to visitors whose device is not on UK time.');
    line('region.toIntl.action', 'Switch to international website', 'Button in the suggestion bar. Opens pickupradar.com.');
    line('region.stay', 'Stay here', 'Button in the suggestion bar. Closes it and keeps the visitor on this website.');
    return text;
  })()
  /* SITE_TEXT_END */
  ;

  var header = document.querySelector('[data-site-header]');
  if (header) {
    var update = function () {
      header.classList.toggle('is-scrolled', (window.scrollY || window.pageYOffset) > 8);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  var examples = document.querySelectorAll('.w-example .preview-root');
  if (examples.length) {
    var fit = function () {
      var viewportWidth = document.documentElement.clientWidth || window.innerWidth;
      for (var i = 0; i < examples.length; i++) {
        var phoneWidth = examples[i].offsetWidth || 418;
        var scale = Math.min(1, Math.max(0.5, (viewportWidth - 24) / phoneWidth));
        examples[i].style.setProperty('--preview-fit-scale', String(scale));
      }
    };
    fit();
    window.addEventListener('resize', fit);
  }
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var questions = document.querySelectorAll('.w-faq details');
  for (var q = 0; q < questions.length; q++) {
    questions[q].addEventListener('toggle', function (event) {
      var item = event.currentTarget;
      if (!item.open) return;
      var box = item.getBoundingClientRect();
      if (box.bottom > window.innerHeight) {
        item.scrollIntoView({ block: box.height > window.innerHeight ? 'start' : 'end', behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
  }

  var topButton = null;
  if (!document.body.classList.contains('page-live-preview')) {
    topButton = document.createElement('button');
    topButton.type = 'button';
    topButton.className = 'w-top';
    topButton.hidden = true;
    topButton.setAttribute('aria-label', 'Back to top');
    topButton.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M11 20V7.4l-5.6 5.7L4 11.7 12 3.6l8 8.1-1.4 1.4L13 7.4V20z"/></svg>';
    topButton.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      var skip = document.querySelector('.w-brand');
      if (skip) skip.focus({ preventScroll: true });
    });
    document.body.appendChild(topButton);
    var updateTop = function () {
      var y = window.scrollY || window.pageYOffset;
      topButton.hidden = y <= window.innerHeight;
    };
    updateTop();
    window.addEventListener('scroll', updateTop, { passive: true });
  }

  if (!document.body.hasAttribute('data-site-i18n-page')) return;

  var STORAGE_KEY = 'pickupradar_language_v1';
  var I18N_VERSION = 'c096956';
  var CC = window.PickupRadarLogic && window.PickupRadarLogic.countryConfig;
  var RTL = (CC && CC.RTL_LANGUAGE_CODES) || ['ur', 'ar', 'fa', 'ps', 'prs'];
  var LANGUAGE_ENTRIES = CC && CC.getAllLanguageEntries
    ? CC.getAllLanguageEntries()
    : [{ name: 'English', code: 'en', display: 'English' }];
  var CODE_SET = {};
  for (var n = 0; n < LANGUAGE_ENTRIES.length; n++) CODE_SET[LANGUAGE_ENTRIES[n].code] = true;
  var APP_ENGLISH = {};
  Object.keys(SITE_TEXT).forEach(function (id) {
    if (SITE_TEXT[id].app) APP_ENGLISH[SITE_TEXT[id].app] = SITE_TEXT[id].en;
  });

  var dictionaryCache = {};
  var siteManifestRequest = null;
  var siteDictionaryCache = {};
  var languageCode = 'en';
  var requestedCode = null;
  var dict = null;
  var englishDict = null;
  var siteDict = null;
  var requestId = 0;
  var moreExpanded = false;
  var focusExtra = false;
  var activeOpener = null;

  function isRtl(code) {
    return RTL.indexOf(code) !== -1;
  }

  function displayName(code) {
    for (var i = 0; i < LANGUAGE_ENTRIES.length; i++) {
      if (LANGUAGE_ENTRIES[i].code === code) return LANGUAGE_ENTRIES[i].display;
    }
    return 'English';
  }

  function known(code) {
    return !!CODE_SET[code];
  }

  function readSaved() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return saved && known(saved) ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function save(code) {
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch (error) {
      // Storage blocked: the choice still applies until the page is closed.
    }
  }

  function dispatch(code) {
    try {
      window.dispatchEvent(new CustomEvent('pickupradar-language', { detail: { code: code } }));
    } catch (error) {
      // The saved choice still applies on the next load.
    }
  }

  // Same mapping as the phone preview and the app (mapPhoneLocaleToPickupRadarCode).
  function mapLocale(tag) {
    var parts = String(tag || '').replace(/_/g, '-').toLowerCase().split('-').filter(Boolean);
    var lang = parts[0];
    if (!lang) return null;
    function has(part) { return parts.indexOf(part) !== -1; }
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
    if (lang === 'no' || lang === 'nn') return CODE_SET.nb ? 'nb' : null;
    return CODE_SET[lang] ? lang : null;
  }

  function detectBrowser() {
    var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]) || [];
    for (var i = 0; i < list.length; i++) {
      var code = mapLocale(list[i]);
      if (code) return code;
    }
    return null;
  }

  function loadDict(code) {
    if (dictionaryCache[code]) return Promise.resolve(dictionaryCache[code]);
    return fetch('/i18n/' + encodeURIComponent(code) + '.json?v=' + I18N_VERSION, { credentials: 'omit' })
      .then(function (response) {
        if (!response.ok) throw new Error('Language file unavailable');
        return response.json();
      })
      .then(function (data) {
        if (!data || typeof data !== 'object') throw new Error('Language file unavailable');
        dictionaryCache[code] = data;
        return data;
      });
  }

  function placeholderList(text) {
    return (String(text).match(/\{\w+\}/g) || []).slice().sort().join(',');
  }

  function loadSiteManifest() {
    if (!siteManifestRequest) {
      siteManifestRequest = fetch('/i18n-web/site/manifest.json', { credentials: 'omit', cache: 'no-cache' })
        .then(function (response) { return response.ok ? response.json() : null; })
        .then(function (manifest) {
          return manifest && manifest.languages && typeof manifest.languages === 'object' ? manifest.languages : {};
        })
        .catch(function () {
          siteManifestRequest = null;
          return {};
        });
    }
    return siteManifestRequest;
  }

  function readSiteStrings(file) {
    var strings = {};
    var source = file && file.strings;
    if (!source || typeof source !== 'object') return strings;
    Object.keys(SITE_TEXT).forEach(function (id) {
      var entry = SITE_TEXT[id];
      if (!entry || entry.app) return;
      var item = source[id];
      if (!item || typeof item.text !== 'string' || !item.text.trim()) return;
      if (item.en !== entry.en || placeholderList(item.text) !== placeholderList(entry.en)) return;
      strings[id] = item.text;
    });
    return strings;
  }

  function loadSiteDict(code) {
    if (code === 'en') return Promise.resolve(null);
    return loadSiteManifest().then(function (languages) {
      var entry = languages[code];
      if (!entry || typeof entry.v !== 'string') return null;
      var cacheKey = code + '@' + entry.v;
      if (!siteDictionaryCache[cacheKey]) {
        siteDictionaryCache[cacheKey] = fetch('/i18n-web/site/' + encodeURIComponent(code) + '.json?v=' + encodeURIComponent(entry.v), { credentials: 'omit' })
          .then(function (response) {
            if (!response.ok) throw new Error('Website language file unavailable');
            return response.json();
          })
          .then(readSiteStrings)
          .catch(function (error) {
            delete siteDictionaryCache[cacheKey];
            throw error;
          });
      }
      return siteDictionaryCache[cacheKey];
    }).catch(function () {
      return null;
    });
  }

  // The website shows another language only once its website translation is published.
  // Until then the whole marketing page stays English (app labels too), so a page never
  // mixes languages. The phone preview still follows the chosen language on its own.
  function siteActive() {
    return languageCode !== 'en' && !!siteDict && Object.keys(siteDict).length > 0;
  }

  function pageLanguage() {
    return siteActive() ? languageCode : 'en';
  }

  function englishAppString(appKey) {
    if (englishDict && typeof englishDict[appKey] === 'string') return englishDict[appKey];
    return APP_ENGLISH[appKey] || '';
  }

  function appString(appKey, english) {
    if (!english && siteActive() && dict && typeof dict[appKey] === 'string') return dict[appKey];
    return englishAppString(appKey);
  }

  // translated: true when the text is in the page language (English counts on an English page).
  function resolve(key) {
    var entry = SITE_TEXT[key];
    if (!entry) return null;
    var active = siteActive();
    if (entry.app) {
      var fromApp = active && dict && typeof dict[entry.app] === 'string';
      return { text: appString(entry.app) || entry.en, translated: !active || fromApp };
    }
    var template = entry.en;
    var translated = !active;
    if (active && siteDict && typeof siteDict[key] === 'string') {
      template = siteDict[key];
      translated = true;
    }
    // An English sentence keeps English app labels, so it is never half translated.
    var englishSlots = !translated || !active;
    if (entry.appSlots) {
      template = template.replace(/\{(\w+)\}/g, function (match, name) {
        if (!entry.appSlots[name]) return match;
        return appString(entry.appSlots[name], englishSlots) || match;
      });
    }
    return { text: template, translated: translated };
  }

  // Wait ranges such as "10–15 min" and "15+ min" read left to right in every language.
  var LTR_KEYS = {
    'shared.term.under5': true,
    'shared.term.fiveToTen': true,
    'shared.term.tenToFifteen': true,
    'shared.term.fifteenPlus': true,
  };

  function mark(el, translated, key) {
    if (el.tagName === 'META' || el.tagName === 'TITLE') return;
    if (pageLanguage() === 'en') {
      el.removeAttribute('lang');
      el.removeAttribute('dir');
      return;
    }
    if (translated) {
      el.setAttribute('lang', languageCode);
      el.setAttribute('dir', key && LTR_KEYS[key] ? 'ltr' : isRtl(languageCode) ? 'rtl' : 'ltr');
    } else {
      el.setAttribute('lang', 'en');
      el.setAttribute('dir', 'ltr');
    }
  }

  function appendText(parent, text) {
    var parts = String(text).split(/(\+?\d+ RP)/);
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      if (/^\+?\d+ RP$/.test(parts[i])) {
        var bdi = document.createElement('bdi');
        bdi.setAttribute('dir', 'ltr');
        bdi.textContent = parts[i];
        parent.appendChild(bdi);
      } else {
        parent.appendChild(document.createTextNode(parts[i]));
      }
    }
  }

  function fillElement(el, text) {
    if (!/\d+ RP/.test(text)) {
      el.textContent = text;
      return;
    }
    el.textContent = '';
    appendText(el, text);
  }

  function applyText(el, key) {
    var info = resolve(key);
    if (!info) return;
    var slots = {};
    for (var c = 0; c < el.children.length; c++) {
      var slotName = el.children[c].getAttribute('data-site-slot');
      if (slotName) slots[slotName] = el.children[c];
    }
    var slotNames = Object.keys(slots);
    if (slotNames.length) {
      var parts = info.text.split(/(\{\w+\})/);
      var frag = document.createDocumentFragment();
      for (var p = 0; p < parts.length; p++) {
        var found = /^\{(\w+)\}$/.exec(parts[p]);
        if (found && slots[found[1]]) frag.appendChild(slots[found[1]]);
        else if (parts[p]) appendText(frag, parts[p]);
      }
      el.textContent = '';
      el.appendChild(frag);
    } else if (el.tagName === 'META') {
      el.setAttribute('content', info.text);
    } else {
      fillElement(el, info.text);
    }
    mark(el, info.translated, key);
  }

  function depth(el) {
    var count = 0;
    while (el) {
      count += 1;
      el = el.parentElement;
    }
    return count;
  }

  function updateLanguageLabels() {
    var name = displayName(languageCode);
    var labels = document.querySelectorAll('[data-site-language-label]');
    for (var i = 0; i < labels.length; i++) {
      labels[i].textContent = name;
      labels[i].setAttribute('lang', languageCode);
      labels[i].setAttribute('dir', isRtl(languageCode) ? 'rtl' : 'ltr');
    }
    var word = resolve('shared.ui.language');
    var openers = document.querySelectorAll('[data-site-language-open]');
    for (var j = 0; j < openers.length; j++) {
      openers[j].setAttribute('aria-label', (word ? word.text : 'Language') + ', ' + name);
    }
  }

  // Legal pages: dates in the page language, and notes shown only in translated languages.
  function renderLegal(page) {
    var dates = document.querySelectorAll('[data-site-date]');
    for (var d = 0; d < dates.length; d++) {
      var iso = dates[d].getAttribute('datetime');
      var value = iso ? new Date(iso + 'T12:00:00Z') : null;
      if (!value || isNaN(value.getTime())) continue;
      try {
        dates[d].textContent = new Intl.DateTimeFormat(page === 'en' ? 'en-GB' : page, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(value);
      } catch (error) {
        // Unknown locale in this browser: keep the English date.
      }
    }
    var notes = document.querySelectorAll('[data-site-translated-only]');
    for (var n = 0; n < notes.length; n++) notes[n].hidden = page === 'en';
  }

  function render() {
    // English until this language's website translation is published. Structured data stays
    // en-GB: the pages have one English URL each.
    var page = pageLanguage();
    renderLegal(page);
    document.documentElement.lang = page;
    document.documentElement.dir = page !== 'en' && isRtl(page) ? 'rtl' : 'ltr';
    // The homepage example is a fixed left-to-right mock. Translated labels set their own
    // direction. The interactive preview sets direction on its own phone screen.
    var samplePhones = document.querySelectorAll('.w-example .phone-screen');
    for (var p = 0; p < samplePhones.length; p++) {
      samplePhones[p].setAttribute('lang', 'en');
      samplePhones[p].setAttribute('dir', 'ltr');
    }
    var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-site-i18n], [data-site-i18n-aria]'));
    nodes.sort(function (a, b) { return depth(b) - depth(a); });
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-site-i18n');
      if (key) applyText(nodes[i], key);
      var aria = nodes[i].getAttribute('data-site-i18n-aria');
      if (aria) {
        var info = resolve(aria);
        if (info) {
          nodes[i].setAttribute('aria-label', info.text);
          if (!key) mark(nodes[i], info.translated);
        }
      }
    }
    updateLanguageLabels();
    if (topButton) {
      var back = resolve('shared.term.backToTop');
      if (back) topButton.setAttribute('aria-label', back.text);
    }
    updateDialogChrome();
    if (dialog && !dialog.hidden) renderList();
  }

  function applyLanguage(code, settings) {
    if (!known(code)) return;
    if (code === languageCode && requestedCode === code && englishDict) return;
    var id = ++requestId;
    requestedCode = code;
    var persist = !!(settings && settings.persist);
    var notify = !!(settings && settings.notify);
    Promise.all([
      code === 'en' ? Promise.resolve(null) : loadDict(code),
      loadDict('en'),
      loadSiteDict(code),
    ]).then(function (parts) {
      if (id !== requestId) return;
      englishDict = parts[1];
      dict = code === 'en' ? englishDict : parts[0];
      siteDict = parts[2];
      languageCode = code;
      if (persist) save(code);
      render();
      if (notify) dispatch(code);
    }).catch(function () {
      if (id !== requestId) return;
      requestedCode = languageCode;
    });
  }

  var dialog = document.createElement('div');
  dialog.className = 'w-lang-dialog';
  dialog.id = 'site-language-dialog';
  dialog.hidden = true;
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'site-language-title');
  var panel = document.createElement('div');
  panel.className = 'w-lang-panel';
  var dialogHead = document.createElement('div');
  dialogHead.className = 'w-lang-head';
  var dialogTitle = document.createElement('h2');
  dialogTitle.id = 'site-language-title';
  dialogTitle.className = 'w-lang-title';
  var closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'w-lang-close';
  dialogHead.appendChild(dialogTitle);
  dialogHead.appendChild(closeButton);
  var search = document.createElement('input');
  search.className = 'w-lang-search';
  search.type = 'search';
  search.setAttribute('autocomplete', 'off');
  search.setAttribute('autocapitalize', 'off');
  search.setAttribute('spellcheck', 'false');
  search.setAttribute('enterkeyhint', 'search');
  var list = document.createElement('div');
  list.className = 'w-lang-list';
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-labelledby', 'site-language-title');
  panel.appendChild(dialogHead);
  panel.appendChild(search);
  panel.appendChild(list);
  dialog.appendChild(panel);
  document.body.appendChild(dialog);

  function updateDialogChrome() {
    var title = resolve('shared.ui.language');
    var close = resolve('shared.ui.close');
    var searchLabel = resolve('shared.ui.search');
    if (title) dialogTitle.textContent = title.text;
    if (close) closeButton.textContent = close.text;
    if (searchLabel) {
      search.setAttribute('placeholder', searchLabel.text);
      search.setAttribute('aria-label', searchLabel.text);
    }
    mark(dialogTitle, title ? title.translated : true);
    mark(closeButton, close ? close.translated : true);
  }

  function normalize(value) {
    return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }

  function optionButtons() {
    return Array.prototype.slice.call(list.querySelectorAll('[data-site-language-code], [data-site-language-more]'));
  }

  function renderList() {
    var query = normalize(search.value);
    var rows = [];
    var showMore = false;
    var moreCodes = {};
    if (query) {
      rows = LANGUAGE_ENTRIES.filter(function (entry) {
        return normalize(entry.name).indexOf(query) !== -1 ||
          normalize(entry.display).indexOf(query) !== -1 ||
          normalize(entry.code).indexOf(query) !== -1;
      });
    } else if (!CC || !CC.buildLanguagePickerSections) {
      rows = LANGUAGE_ENTRIES.slice();
    } else {
      var sections = CC.buildLanguagePickerSections('Milton Keynes', LANGUAGE_ENTRIES, languageCode, function () { return true; });
      sections.more.forEach(function (entry) { moreCodes[entry.code] = true; });
      if (moreExpanded) rows = sections.recommended.concat(sections.more);
      else {
        rows = sections.recommended;
        showMore = sections.more.length > 0;
      }
    }
    var previous = document.activeElement && document.activeElement.getAttribute && list.contains(document.activeElement)
      ? document.activeElement.getAttribute('data-site-language-code')
      : '';
    list.textContent = '';
    if (!rows.length) {
      var empty = document.createElement('p');
      empty.className = 'w-lang-empty';
      var emptyInfo = resolve('shared.ui.noResults');
      empty.textContent = emptyInfo ? emptyInfo.text : 'No languages found';
      mark(empty, emptyInfo ? emptyInfo.translated : true);
      list.appendChild(empty);
    }
    var activeWord = resolve('shared.ui.active');
    rows.forEach(function (entry) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'w-lang-option';
      button.setAttribute('role', 'option');
      button.setAttribute('data-site-language-code', entry.code);
      if (moreCodes[entry.code]) button.setAttribute('data-site-language-extra', 'true');
      var selected = entry.code === languageCode;
      button.setAttribute('aria-selected', selected ? 'true' : 'false');
      var name = document.createElement('span');
      name.className = 'w-lang-option-name';
      name.textContent = entry.display;
      name.setAttribute('lang', entry.code);
      name.setAttribute('dir', isRtl(entry.code) ? 'rtl' : 'ltr');
      button.appendChild(name);
      if (selected) {
        var active = document.createElement('span');
        active.className = 'w-lang-active';
        active.textContent = activeWord ? activeWord.text : 'Active';
        mark(active, activeWord ? activeWord.translated : true);
        button.appendChild(active);
      }
      button.addEventListener('click', function () { selectLanguage(entry.code); });
      list.appendChild(button);
    });
    if (showMore) {
      var more = document.createElement('button');
      more.type = 'button';
      more.className = 'w-lang-more';
      more.setAttribute('data-site-language-more', 'true');
      var moreInfo = resolve('shared.ui.more');
      more.textContent = moreInfo ? moreInfo.text : 'More languages';
      mark(more, moreInfo ? moreInfo.translated : true);
      var chevron = document.createElement('span');
      chevron.className = 'w-lang-chevron';
      chevron.setAttribute('aria-hidden', 'true');
      chevron.textContent = isRtl(languageCode) ? '‹' : '›';
      more.appendChild(chevron);
      more.addEventListener('click', function () {
        moreExpanded = true;
        focusExtra = true;
        renderList();
      });
      list.appendChild(more);
    }
    if (focusExtra) {
      focusExtra = false;
      var extra = list.querySelector('[data-site-language-extra]');
      if (extra) extra.focus();
    } else if (previous) {
      var again = list.querySelector('[data-site-language-code="' + previous + '"]');
      if (again) again.focus();
    }
  }

  // While the sheet is open on a narrow screen, pin it to the visual viewport so
  // the iPhone keyboard cannot cover the search field. Desktop keeps the CSS layout.
  var langDialogViewportBound = false;

  function langDialogIsNarrow() {
    if (window.matchMedia) return !window.matchMedia('(min-width: 720px)').matches;
    return window.innerWidth < 720;
  }

  function clearLangDialogViewport() {
    dialog.style.top = '';
    dialog.style.right = '';
    dialog.style.bottom = '';
    dialog.style.left = '';
    dialog.style.width = '';
    dialog.style.height = '';
    panel.style.maxHeight = '';
  }

  function syncLangDialogViewport() {
    var view = window.visualViewport;
    if (dialog.hidden || !langDialogIsNarrow() || !view || !(view.width > 0) || !(view.height > 0)) {
      clearLangDialogViewport();
      return;
    }
    var top = view.offsetTop;
    var left = view.offsetLeft;
    dialog.style.top = top + 'px';
    dialog.style.left = left + 'px';
    dialog.style.right = 'auto';
    dialog.style.bottom = 'auto';
    dialog.style.width = view.width + 'px';
    dialog.style.height = view.height + 'px';
    var box = window.getComputedStyle(dialog);
    var padTop = parseFloat(box.paddingTop) || 0;
    var padBottom = parseFloat(box.paddingBottom) || 0;
    var available = view.height - padTop - padBottom;
    if (available < 0) available = 0;
    // 640 matches the cap on .w-lang-panel.
    panel.style.maxHeight = Math.min(640, available) + 'px';
  }

  function bindLangDialogViewport() {
    if (langDialogViewportBound) return;
    langDialogViewportBound = true;
    window.addEventListener('resize', syncLangDialogViewport);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', syncLangDialogViewport);
      window.visualViewport.addEventListener('scroll', syncLangDialogViewport);
    }
  }

  function unbindLangDialogViewport() {
    if (!langDialogViewportBound) return;
    langDialogViewportBound = false;
    window.removeEventListener('resize', syncLangDialogViewport);
    if (window.visualViewport) {
      window.visualViewport.removeEventListener('resize', syncLangDialogViewport);
      window.visualViewport.removeEventListener('scroll', syncLangDialogViewport);
    }
  }

  function openDialog(opener) {
    activeOpener = opener || activeOpener;
    moreExpanded = false;
    search.value = '';
    dialog.hidden = false;
    document.body.classList.add('w-lang-open');
    if (activeOpener) activeOpener.setAttribute('aria-expanded', 'true');
    updateDialogChrome();
    renderList();
    var selected = list.querySelector('[aria-selected="true"]');
    if (selected && selected.scrollIntoView) selected.scrollIntoView({ block: 'nearest' });
    bindLangDialogViewport();
    syncLangDialogViewport();
    search.focus();
  }

  function closeDialog() {
    if (dialog.hidden) return;
    dialog.hidden = true;
    document.body.classList.remove('w-lang-open');
    unbindLangDialogViewport();
    clearLangDialogViewport();
    var openers = document.querySelectorAll('[data-site-language-open]');
    for (var i = 0; i < openers.length; i++) openers[i].setAttribute('aria-expanded', 'false');
    if (activeOpener && document.contains(activeOpener)) activeOpener.focus();
  }

  function selectLanguage(code) {
    closeDialog();
    if (!code || code === languageCode) return;
    applyLanguage(code, { persist: true, notify: true });
  }

  function focusable() {
    return Array.prototype.filter.call(panel.querySelectorAll('button, input'), function (el) {
      return !el.closest('[hidden]');
    });
  }

  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) closeDialog();
  });
  closeButton.addEventListener('click', closeDialog);
  search.addEventListener('input', function () {
    renderList();
    syncLangDialogViewport();
  });
  document.addEventListener('keydown', function (event) {
    if (dialog.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDialog();
      return;
    }
    var options = optionButtons();
    var index = options.indexOf(document.activeElement);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
      if (!options.length) return;
      event.preventDefault();
      var next = 0;
      if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = options.length - 1;
      else if (event.key === 'ArrowDown') {
        if (index === -1) next = 0;
        else next = Math.min(options.length - 1, index + 1);
      } else if (index <= 0) {
        search.focus();
        return;
      } else next = index - 1;
      options[next].focus();
      return;
    }
    if (event.key !== 'Tab') return;
    var items = focusable();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  var openers = document.querySelectorAll('[data-site-language-open]');
  for (var o = 0; o < openers.length; o++) {
    openers[o].addEventListener('click', function (event) { openDialog(event.currentTarget); });
  }

  window.addEventListener('pickupradar-language', function (event) {
    var code = event.detail && event.detail.code;
    if (!code || code === languageCode || code === requestedCode || !known(code)) return;
    applyLanguage(code, { persist: false, notify: false });
  });
  window.addEventListener('storage', function (event) {
    if (event.key !== STORAGE_KEY || !event.newValue || event.newValue === languageCode || !known(event.newValue)) return;
    applyLanguage(event.newValue, { persist: false, notify: false });
  });

  // Regional websites: pickupradar.co.uk is for UK drivers, pickupradar.com for everyone else.
  // Only a dismissible suggestion, never a redirect. The device time zone decides whether to
  // suggest the other website; an unknown time zone suggests nothing. Nothing about location is
  // stored: only the visitor's own choice ("uk" or "intl"), per website (storage is per domain,
  // so the switch link carries ?region= and the other website records the same choice).
  var SITE_REGION = 'uk';
  var REGION_KEY = 'pickupradar_region_choice_v1';
  var REGION_HOSTS = { uk: 'https://pickupradar.co.uk', intl: 'https://pickupradar.com' };
  // Pages that exist on both websites. Anything else (404) switches to the other homepage.
  var REGION_PAGES = { '/': 1, '/index.html': 1, '/app.html': 1, '/early-access.html': 1, '/support.html': 1, '/privacy.html': 1, '/delete-account.html': 1 };
  // The suggestion bar never interrupts support, privacy, account deletion or error pages.
  var REGION_BANNER_PAGES = { '/': 1, '/index.html': 1, '/app.html': 1, '/early-access.html': 1 };
  var UK_TIME_ZONES = { 'Europe/London': 1, 'Europe/Belfast': 1, 'Europe/Jersey': 1, 'Europe/Guernsey': 1, 'Europe/Isle_of_Man': 1, 'GB': 1, 'GB-Eire': 1 };
  var TRACKING_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

  function readRegionChoice() {
    try {
      var value = localStorage.getItem(REGION_KEY);
      return value === 'uk' || value === 'intl' ? value : null;
    } catch (error) {
      return null;
    }
  }

  function saveRegionChoice(value) {
    try {
      localStorage.setItem(REGION_KEY, value);
    } catch (error) {
      // Storage blocked: the bar may be offered again on the next page.
    }
  }

  function deviceRegion() {
    var zone = '';
    try {
      zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch (error) {
      zone = '';
    }
    if (!zone || /^(UTC|UCT|GMT|Etc\/|Universal|Zulu)/i.test(zone)) return null;
    return UK_TIME_ZONES[zone] ? 'uk' : 'intl';
  }

  function regionUrl(target) {
    var path = REGION_PAGES[location.pathname] ? location.pathname : '/';
    var out = ['region=' + target];
    var chosenLanguage = readSaved();
    if (chosenLanguage) out.push('lang=' + encodeURIComponent(chosenLanguage));
    var current = null;
    try { current = new URLSearchParams(location.search); } catch (error) { current = null; }
    if (current) {
      TRACKING_PARAMS.forEach(function (name) {
        var value = current.get(name);
        if (value) out.push(name + '=' + encodeURIComponent(value));
      });
    }
    var hash = path === location.pathname ? location.hash : '';
    return REGION_HOSTS[target] + path + '?' + out.join('&') + hash;
  }

  // Arriving from the other website: record the choice and language, then tidy the address bar
  // (marketing parameters stay).
  (function readIncomingRegion() {
    var params = null;
    try { params = new URLSearchParams(location.search); } catch (error) { return; }
    var incoming = params.get('region');
    var incomingLanguage = params.get('lang');
    if (!incoming && !incomingLanguage) return;
    if (incoming === SITE_REGION) saveRegionChoice(incoming);
    if (incomingLanguage && known(incomingLanguage)) save(incomingLanguage);
    params.delete('region');
    params.delete('lang');
    var rest = params.toString();
    try {
      history.replaceState(history.state, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
    } catch (error) {
      // Older browsers keep the parameters in the address bar; nothing else changes.
    }
  })();

  function regionLink(target, labelKey, english) {
    var el;
    if (target === SITE_REGION) {
      el = document.createElement('strong');
      el.setAttribute('aria-current', 'true');
    } else {
      el = document.createElement('a');
      el.href = regionUrl(target);
      el.addEventListener('click', function (event) {
        saveRegionChoice(target);
        event.currentTarget.href = regionUrl(target);
      });
    }
    el.setAttribute('data-site-i18n', labelKey);
    el.textContent = english;
    return el;
  }

  (function addFooterRegion() {
    var wrap = document.querySelector('.w-footer .w-wrap');
    if (!wrap) return;
    var row = document.createElement('p');
    row.className = 'w-footer-region';
    var label = document.createElement('span');
    label.setAttribute('data-site-i18n', 'region.label');
    label.textContent = 'Region';
    row.appendChild(label);
    row.appendChild(document.createTextNode(': '));
    row.appendChild(regionLink('uk', 'region.uk', 'UK'));
    row.appendChild(document.createTextNode(' · '));
    row.appendChild(regionLink('intl', 'region.intl', 'International'));
    var small = wrap.querySelector('.w-footer-small');
    wrap.insertBefore(row, small || null);
  })();

  (function addRegionBanner() {
    if (!REGION_BANNER_PAGES[location.pathname]) return;
    if (readRegionChoice()) return;
    var device = deviceRegion();
    if (!device || device === SITE_REGION) return;
    var toUk = device === 'uk';
    var bar = document.createElement('div');
    bar.className = 'w-region';
    bar.setAttribute('role', 'region');
    bar.setAttribute('data-site-i18n-aria', 'region.label');
    bar.setAttribute('aria-label', 'Region');
    var inner = document.createElement('div');
    inner.className = 'w-wrap w-region-inner';
    var title = document.createElement('p');
    title.className = 'w-region-text';
    title.setAttribute('data-site-i18n', toUk ? 'region.toUk.title' : 'region.toIntl.title');
    title.textContent = toUk ? 'Delivering in the UK?' : 'Delivering outside the UK?';
    var actions = document.createElement('div');
    actions.className = 'w-region-actions';
    var go = regionLink(device, toUk ? 'region.toUk.action' : 'region.toIntl.action', toUk ? 'Switch to UK website' : 'Switch to international website');
    go.className = 'w-region-go';
    var stay = document.createElement('button');
    stay.type = 'button';
    stay.className = 'w-region-stay';
    stay.setAttribute('data-site-i18n', 'region.stay');
    stay.textContent = 'Stay here';
    stay.addEventListener('click', function () {
      saveRegionChoice(SITE_REGION);
      if (bar.parentNode) bar.parentNode.removeChild(bar);
    });
    actions.appendChild(go);
    actions.appendChild(stay);
    inner.appendChild(title);
    inner.appendChild(actions);
    bar.appendChild(inner);
    var siteHeader = document.querySelector('[data-site-header]');
    if (siteHeader && siteHeader.parentNode) siteHeader.parentNode.insertBefore(bar, siteHeader);
    else document.body.insertBefore(bar, document.body.firstChild);
  })();

  // Home, step 3: choose a wait, as in the app. The list in step 2 then shows it.
  (function setupWaitChoice() {
    var group = document.querySelector('.w-buckets');
    if (!group) return;
    var shown = document.querySelector('[data-wait-shown]');
    var points = document.querySelector('.w-rp');
    group.addEventListener('click', function (event) {
      var chosen = event.target.closest ? event.target.closest('.w-bucket') : null;
      if (!chosen) return;
      var all = group.querySelectorAll('.w-bucket');
      for (var i = 0; i < all.length; i += 1) all[i].setAttribute('aria-pressed', all[i] === chosen ? 'true' : 'false');
      var label = chosen.querySelector('[data-site-i18n]');
      if (shown && label) {
        shown.setAttribute('data-site-i18n', label.getAttribute('data-site-i18n'));
        shown.textContent = label.textContent;
        shown.style.setProperty('--c', chosen.style.getPropertyValue('--c'));
      }
      if (points) {
        points.classList.remove('w-pop');
        void points.offsetWidth;
        points.classList.add('w-pop');
      }
    });
  })();

  // Our own visit counter (no cookie, no IP address stored). What it keeps: privacy page, "Website statistics".
  (function countVisits() {
    var COUNTER = 'https://pickupradar-visits.pages.dev/api/visit';
    var OFF_KEY = 'pickupradar_visits_off';
    function isOff() {
      try { return window.localStorage.getItem(OFF_KEY) === '1'; } catch (error) { return false; }
    }
    function send(kind, inside) {
      if (isOff() || !/(^|\.)pickupradar\.(com|co\.uk)$/.test(location.hostname)) return;
      var from = '';
      try { from = new URLSearchParams(location.search).get('utm_source') || (document.referrer ? new URL(document.referrer).hostname : ''); } catch (error) { from = ''; }
      if (from && (!/^[a-z0-9.-]{1,60}$/i.test(from) || /(?:^|\.)\d{1,3}(?:\.\d{1,3}){3}\.?$/.test(from))) from = 'Other';
      var own = from.replace(/^www\./, '') === location.hostname.replace(/^www\./, '');
      var body = JSON.stringify({
        p: document.querySelector('[data-site-i18n^="notfound."]') ? '/404' : location.pathname.toLowerCase().replace(/\.html$/, '').replace(/\/index$/, '/').slice(0, 60) || '/',
        k: kind, r: own ? '' : from.slice(0, 60), i: own || inside ? 1 : 0, l: document.documentElement.lang || ''
      });
      try {
        if (navigator.sendBeacon && navigator.sendBeacon(COUNTER, body)) return;
        fetch(COUNTER, { method: 'POST', mode: 'no-cors', keepalive: true, body: body }).catch(function () {});
      } catch (error) { /* not counted */ }
    }
    var counted = false;
    function countPage() {
      if (counted || document.visibilityState !== 'visible') return;
      counted = true;
      send('page', false);
    }
    // A second later, so that the page comes first and a page opened by mistake is not a visit.
    function soon() { window.setTimeout(countPage, 1000); }
    if (document.readyState === 'complete') soon(); else window.addEventListener('load', soon);
    document.addEventListener('visibilitychange', soon);
    document.addEventListener('click', function (event) {
      var link = event.target && event.target.closest ? event.target.closest('a[href]') : null;
      if (!link) return;
      if (/^https:\/\/(apps|itunes)\.apple\.com\//.test(link.href)) send('ios', true);
      else if (/^https:\/\/play\.google\.com\/store\//.test(link.href)) send('android', true);
    }, true);
    var button = document.querySelector('[data-visits-off]');
    if (!button) return;
    var note = document.querySelector('[data-visits-note]');
    function show() {
      button.textContent = isOff() ? 'Count my visits again' : 'Don\u2019t count my visits';
      if (note) note.textContent = isOff() ? 'Your visits are not counted in this browser.' : 'Your visits are counted in this browser.';
    }
    button.hidden = false;
    button.addEventListener('click', function () {
      try { if (isOff()) window.localStorage.removeItem(OFF_KEY); else window.localStorage.setItem(OFF_KEY, '1'); } catch (error) { /* storage is blocked */ }
      show();
    });
    show();
  })();

  var savedLanguage = readSaved();
  var initialLanguage = savedLanguage || detectBrowser() || 'en';
  if (initialLanguage === 'en') applyLanguage('en', { persist: false, notify: false });
  else applyLanguage(initialLanguage, { persist: false, notify: false });
})();
