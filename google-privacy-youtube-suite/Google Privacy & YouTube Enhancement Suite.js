// ==UserScript==
// @name         Google Privacy & YouTube Enhancement Suite
// @namespace    privacy-yt-suite
// @description  Google anti-tracking (/url + encrypted /goto links) + Endless scroll + Search blocklist + YouTube (can be switched off): search-only home, ad skip/block, SponsorBlock skipper, anti-Shorts, clean video links (no &pp=), autoplay off, optional old UI, focus mode, grid, region setter (country name or code)
// @version      4.5.0
// @icon         https://www.google.com/s2/favicons?sz=64&domain=YouTube.com
// @license      MIT
// @run-at       document-start
// @grant        none
// @match        *://*.google.com/*
// @match        *://*.google.ac/*
// @match        *://*.google.ad/*
// @match        *://*.google.ae/*
// @match        *://*.google.com.af/*
// @match        *://*.google.com.ag/*
// @match        *://*.google.com.ai/*
// @match        *://*.google.al/*
// @match        *://*.google.am/*
// @match        *://*.google.co.ao/*
// @match        *://*.google.com.ar/*
// @match        *://*.google.as/*
// @match        *://*.google.at/*
// @match        *://*.google.com.au/*
// @match        *://*.google.az/*
// @match        *://*.google.ba/*
// @match        *://*.google.com.bd/*
// @match        *://*.google.be/*
// @match        *://*.google.bf/*
// @match        *://*.google.bg/*
// @match        *://*.google.com.bh/*
// @match        *://*.google.bi/*
// @match        *://*.google.bj/*
// @match        *://*.google.com.bn/*
// @match        *://*.google.com.bo/*
// @match        *://*.google.com.br/*
// @match        *://*.google.bs/*
// @match        *://*.google.bt/*
// @match        *://*.google.co.bw/*
// @match        *://*.google.by/*
// @match        *://*.google.com.bz/*
// @match        *://*.google.ca/*
// @match        *://*.google.cd/*
// @match        *://*.google.cf/*
// @match        *://*.google.cg/*
// @match        *://*.google.ch/*
// @match        *://*.google.ci/*
// @match        *://*.google.co.ck/*
// @match        *://*.google.cl/*
// @match        *://*.google.cm/*
// @match        *://*.google.cn/*
// @match        *://*.google.com.co/*
// @match        *://*.google.co.cr/*
// @match        *://*.google.com.cu/*
// @match        *://*.google.cv/*
// @match        *://*.google.com.cy/*
// @match        *://*.google.cz/*
// @match        *://*.google.de/*
// @match        *://*.google.dj/*
// @match        *://*.google.dk/*
// @match        *://*.google.dm/*
// @match        *://*.google.com.do/*
// @match        *://*.google.dz/*
// @match        *://*.google.com.ec/*
// @match        *://*.google.ee/*
// @match        *://*.google.com.eg/*
// @match        *://*.google.es/*
// @match        *://*.google.com.et/*
// @match        *://*.google.fi/*
// @match        *://*.google.com.fj/*
// @match        *://*.google.fm/*
// @match        *://*.google.fr/*
// @match        *://*.google.ga/*
// @match        *://*.google.ge/*
// @match        *://*.google.gg/*
// @match        *://*.google.com.gh/*
// @match        *://*.google.com.gi/*
// @match        *://*.google.gl/*
// @match        *://*.google.gm/*
// @match        *://*.google.gp/*
// @match        *://*.google.gr/*
// @match        *://*.google.com.gt/*
// @match        *://*.google.gy/*
// @match        *://*.google.com.hk/*
// @match        *://*.google.hn/*
// @match        *://*.google.hr/*
// @match        *://*.google.ht/*
// @match        *://*.google.hu/*
// @match        *://*.google.co.id/*
// @match        *://*.google.ie/*
// @match        *://*.google.co.il/*
// @match        *://*.google.im/*
// @match        *://*.google.co.in/*
// @match        *://*.google.iq/*
// @match        *://*.google.is/*
// @match        *://*.google.it/*
// @match        *://*.google.je/*
// @match        *://*.google.com.jm/*
// @match        *://*.google.jo/*
// @match        *://*.google.co.jp/*
// @match        *://*.google.co.ke/*
// @match        *://*.google.com.kh/*
// @match        *://*.google.ki/*
// @match        *://*.google.kg/*
// @match        *://*.google.co.kr/*
// @match        *://*.google.com.kw/*
// @match        *://*.google.kz/*
// @match        *://*.google.la/*
// @match        *://*.google.com.lb/*
// @match        *://*.google.li/*
// @match        *://*.google.lk/*
// @match        *://*.google.co.ls/*
// @match        *://*.google.lt/*
// @match        *://*.google.lu/*
// @match        *://*.google.lv/*
// @match        *://*.google.com.ly/*
// @match        *://*.google.co.ma/*
// @match        *://*.google.md/*
// @match        *://*.google.me/*
// @match        *://*.google.mg/*
// @match        *://*.google.mk/*
// @match        *://*.google.ml/*
// @match        *://*.google.com.mm/*
// @match        *://*.google.mn/*
// @match        *://*.google.ms/*
// @match        *://*.google.com.mt/*
// @match        *://*.google.mu/*
// @match        *://*.google.mv/*
// @match        *://*.google.mw/*
// @match        *://*.google.com.mx/*
// @match        *://*.google.com.my/*
// @match        *://*.google.co.mz/*
// @match        *://*.google.com.na/*
// @match        *://*.google.com.nf/*
// @match        *://*.google.com.ng/*
// @match        *://*.google.com.ni/*
// @match        *://*.google.ne/*
// @match        *://*.google.nl/*
// @match        *://*.google.no/*
// @match        *://*.google.com.np/*
// @match        *://*.google.nr/*
// @match        *://*.google.nu/*
// @match        *://*.google.co.nz/*
// @match        *://*.google.com.om/*
// @match        *://*.google.com.pa/*
// @match        *://*.google.com.pe/*
// @match        *://*.google.com.pg/*
// @match        *://*.google.com.ph/*
// @match        *://*.google.com.pk/*
// @match        *://*.google.pl/*
// @match        *://*.google.pn/*
// @match        *://*.google.com.pr/*
// @match        *://*.google.ps/*
// @match        *://*.google.pt/*
// @match        *://*.google.com.py/*
// @match        *://*.google.com.qa/*
// @match        *://*.google.ro/*
// @match        *://*.google.ru/*
// @match        *://*.google.rw/*
// @match        *://*.google.com.sa/*
// @match        *://*.google.com.sb/*
// @match        *://*.google.sc/*
// @match        *://*.google.se/*
// @match        *://*.google.com.sg/*
// @match        *://*.google.sh/*
// @match        *://*.google.si/*
// @match        *://*.google.sk/*
// @match        *://*.google.com.sl/*
// @match        *://*.google.sn/*
// @match        *://*.google.so/*
// @match        *://*.google.sm/*
// @match        *://*.google.sr/*
// @match        *://*.google.st/*
// @match        *://*.google.com.sv/*
// @match        *://*.google.td/*
// @match        *://*.google.tg/*
// @match        *://*.google.co.th/*
// @match        *://*.google.com.tj/*
// @match        *://*.google.tk/*
// @match        *://*.google.tl/*
// @match        *://*.google.tm/*
// @match        *://*.google.tn/*
// @match        *://*.google.to/*
// @match        *://*.google.com.tr/*
// @match        *://*.google.tt/*
// @match        *://*.google.com.tw/*
// @match        *://*.google.co.tz/*
// @match        *://*.google.com.ua/*
// @match        *://*.google.co.ug/*
// @match        *://*.google.co.uk/*
// @match        *://*.google.com.uy/*
// @match        *://*.google.co.uz/*
// @match        *://*.google.com.vc/*
// @match        *://*.google.co.ve/*
// @match        *://*.google.vg/*
// @match        *://*.google.co.vi/*
// @match        *://*.google.com.vn/*
// @match        *://*.google.vu/*
// @match        *://*.google.ws/*
// @match        *://*.google.rs/*
// @match        *://*.google.co.za/*
// @match        *://*.google.co.zm/*
// @match        *://*.google.co.zw/*
// @match        *://*.google.cat/*
// @match        *://*.google.ng/*
// @match        *://news.google.com/*
// @match        *://*.youtube.com/*
// @match        *://www.youtube-nocookie.com/*
// @match        *://music.youtube.com/*
// @exclude      *://accounts.youtube.com/*
// @exclude      *://www.youtube.com/live_chat_replay*
// @exclude      *://www.youtube.com/persist_identity*
// @exclude      *://studio.youtube.com/*
// @downloadURL  https://update.greasyfork.org/scripts/568928/Google%20Privacy%20%20YouTube%20Enhancement%20Suite.user.js
// @updateURL    https://update.greasyfork.org/scripts/568928/Google%20Privacy%20%20YouTube%20Enhancement%20Suite.meta.js
// ==/UserScript==

/*
 * Google Privacy & YouTube Enhancement Suite v4.5.0
 *
 *  MODULE 1  Google Anti-Track (+ outbound tracking-param stripping)
 *  MODULE 2  YouTube Old Style UI (opt-in)   MODULE 8  Productivity (speed/theater/fullscreen)
 *  MODULE 3  Anti-Shorts (toggle)            MODULE 9  Remaining Time
 *  MODULE 4  Ad skip / mute / speed-up       MODULE 10 Focus Mode
 *  MODULE 6  Endless Google Scroll           MODULE 11 Search URL Cleaner
 *  MODULE 7  Region Setter                   MODULE 12 Search Blocklist (href + visible-domain)
 *  MODULE 13 Redirect-page skipper (Google /url, YouTube /redirect)
 *  MODULE 14 SponsorBlock skipper (privacy-preserving hash-prefix lookups)
 *  MODULE 15 YouTube link cleaner (&pp=, &si=, &feature= off links and the address bar)
 *  FEATURE   Search-only home, grid, hover-preview blocker + pause, autoplay-next off,
 *            search-shelf cleanup, hide AI features, reduce animations, settings panel (Alt+S / Ctrl+?)
 *
 * v4.5.0
 *  NEW
 *  - "Hide AI Features" (Skip & Clean, on by default): hides YouTube's AI video summaries, the "Ask"
 *    button, section and side panel, and "Ask YouTube" in search. Idea: youtube-classic. It finds
 *    them by the drawing of the sparkle icon; this goes by the names YouTube gives those parts,
 *    because YouTube has since redrawn the icon. Chapters and other panels stay.
 *
 * v4.4.1
 *  NEW
 *  - Settings panel: a second "Save & Close" button at the top, on the title line.
 *
 * v4.4.0
 *  NEW
 *  - Region override takes a country NAME or its 2-letter code: "Morocco", "Maroc" or "MA" all give
 *    gl=MA. The field suggests countries as you type, and the line under it shows the code it found.
 *    Naming a country switches the override on; Save applies it to the open search right away.
 *  FIXED
 *  - The region reached only the FIRST search in each tab: the reload-loop guard remembered the path
 *    ("/search"), which is the same for every search. It now remembers the exact URL.
 *  - Hostname checks are regexes, not 'www....' strings. A chat or Markdown page that turns bare web
 *    addresses into links rewrote those strings (3.7.0, and again with 4.3.0), which silently turned
 *    off the search-only home, the old layout and part of the link cleaning. Regexes survive it.
 *
 * v4.3.0
 *  NEW
 *  - "Clean YouTube Links" (Links & Privacy, on by default): video, playlist and channel links and
 *    the address bar lose &pp=, &si= and &feature=, so a copied link is just watch?v=ID. pp is a
 *    base64 protobuf that, on a link from a search, holds the search itself (pp=ygUBdA%3D%3D = "t");
 *    si ties a shared link to whoever shared it. t, list, index, lc and ab_channel stay. A left click
 *    is cleaned in history.pushState/replaceState (YouTube's router never reads the href); hover,
 *    "Copy link address", middle-click and drag go through the href, cleaned as YouTube writes it.
 *
 * v4.2.0
 *  FIXED
 *  - Endless scroll stopped after ONE extra page. It looked for Google's "Next" link (#pnnext) in
 *    the fetched page after removing #foot and moving the results out, found none and took that
 *    for the last page. It now reads the link first and follows it, like Pagetual: page after page,
 *    no 10-page cap. It stops when Google has no Next link, a page comes back empty or repeated,
 *    at a CAPTCHA, or after 3 failed loads in a row (with a pause after each).
 *  - Endless scroll, also: added pages lost their thumbnails/favicons (Google's inline scripts
 *    fill them in and never run in a fetched page); the data: images and Google image-host URLs
 *    are now copied over. Each added page drops its ads, "Did you mean" and related searches
 *    (page 1's stay at the bottom), the pager at the bottom follows the last page loaded, and the
 *    "Page N" divider links to that page. A short page keeps loading without a scroll (3 at most).
 *  - YouTube comments and recommendations missing: the old-layout module (revived by 4.1.0's
 *    hostname fix) sets experiment flags that current YouTube can answer with empty columns, and
 *    focus mode (on by default) hid both the sidebar and the comments.
 *  NEW
 *  - "Enable on YouTube" (YouTube section; reload to apply): off = the suite leaves every YouTube
 *    page alone, for people who customise YouTube with another extension (e.g. Unhook). Alt+S
 *    still opens the panel there, to turn it back on.
 *  - "Old YouTube Layout": the old-UI module is now opt-in (default off; reload to apply).
 *  - "Hide Comments": its own switch. Focus mode now hides the recommendations sidebar, end cards
 *    and end screens only.
 *  CHANGED
 *  - Papyrus font and focus mode are off by default. Saved settings get a one-time reset of these
 *    two (settingsVersion 3), since a saved config stores the old defaults as if chosen; Alt+P /
 *    Alt+F or the panel turn them back on, and that choice is kept.
 *  - Google Maps: the suite has not touched its fonts since 4.1.0 (Papyrus is Search/News/YouTube
 *    only, never on icon fonts). Broken Maps icons came from 3.7.0's Papyrus on every Google page.
 *
 * v4.1.0  (built on 3.7.0; includes the bug fixes of the repo's 4.0.0 but none of its extra features)
 *  FIXED, serious
 *  - 3.7.0 had been pasted through a markdown renderer: 'www.youtube.com' / 'www.google.com' became
 *    Markdown links ('[www.youtube.com](...)') in 5 places. Result: the old-UI module never ran, and
 *    google.com/url (on ccTLD Google) + youtube.com/redirect links were not cleaned.
 *  - "Still watching?" handling hid AND auto-clicked every confirm dialog, i.e. it confirmed
 *    Unsubscribe / Delete prompts by itself. Now: an activity pulse prevents the prompt, and only a
 *    prompt that opened while you were idle, paused the video and has no Cancel button is answered.
 *  - Nag removal deleted YouTube's whole <ytd-popup-container> (every later menu/dialog broke) and
 *    removed the backdrop of ANY modal (Share, Report...) while restarting a video you had paused.
 *    Now only the anti-adblock / Premium dialog and its backdrop go.
 *  - Ads: a leftover survey/countdown node made the script seek the REAL video to its end at 16x,
 *    muted. Now it only presses a visible skip button. After an ad your speed, mute state and
 *    volume come back (3.7.0 restored 1x and left the video muted at volume 0).
 *  - Crash at true document-start (no <html> yet: Violentmonkey/Firefox, "instant" injection).
 *  - Ran inside every Google/YouTube iframe: a gear over reCAPTCHA widgets, a second copy in live
 *    chat, embedded players reloaded by the region setter. Now top window only, except YouTube
 *    /embed/ players (ad skipping + SponsorBlock).
 *  - Gear built with innerHTML threw every 300 ms under Trusted Types (Gmail, Docs). Built with DOM
 *    calls now, and shown on Google Search only (it covered Gmail/Maps/Drive controls); Alt+S works
 *    everywhere.
 *  FIXED
 *  - /shorts/ID?feature=share became /watch?v=ID?feature=share. Shorts links are also caught on click.
 *  - YouTube Music: no search-home takeover (it sent searches to a non-existent /results page),
 *    no forced default speed / theater / fullscreen.
 *  - Papyrus only on Google Search/News and YouTube (its 18px body broke Gmail/Docs), never on
 *    icon-font glyphs (icons turned into words).
 *  - Shortcuts work with macOS Option and AZERTY (KeyboardEvent.code); the bad
 *    "::backdrop #pyt-gear-btn" selector that voided the fullscreen rule is gone.
 *  - Blocklist counter counts unique domains (the preset has 6, it always said 5); URLs typed with
 *    https:// or a path are accepted.
 *  - Endless scroll: off on Images, AI Mode, Shopping... (only plain result lists), continues from
 *    the current page (start=20 -> 30, not 10), stops at the last page or a CAPTCHA, max 10 pages.
 *  - Search URL cleaner leaves AI Mode (udm=50) alone.
 *  - Grid: choosing 3 columns showed 4 on 1201-1600 px screens.
 *  - SponsorBlock: categories sent in random order (Simple Sponsor Skipper); segments submitted for
 *    a different video length are ignored (they point at the wrong moments).
 *  - Old-UI module: experiment flags merged once per mutation batch (was once per added node), player
 *    flags applied once yt.config_ exists (they never were); dropped the dead "Explore/Trending" guide
 *    entry (YouTube retired Trending in 2025, and it overwrote whatever the 2nd guide entry was).
 *  - Default speed goes through the player API, so YouTube's speed menu agrees.
 *  NEW
 *  - Google's encrypted /goto?url=CAES... result links are resolved locally from Google's own page
 *    data (Don't Track Me Google 4.30 technique: window.W_jd, data-lpage). No network request.
 *    The blocklist uses the same resolver before falling back to the visible domain.
 *  - Search-only home: quick links (Subscriptions, History, Watch later, Playlists, You) and a video
 *    left playing in the miniplayer is paused (the feed is hidden, not unloaded).
 *  - "Autoplay Next Off" also pauses channel trailers and the membership-offer video when they start
 *    by themselves (idea: lumynou5); one you start with a click/key on that player keeps playing.
 *  - More ad / Shorts selectors from youtube-classic (Premium family banner, promoted shelves, Shorts
 *    shelves and guide entries).
 *
 * v3.7.0
 *  - REMOVED: Age Restriction Bypass (module 5) - it depended on third-party proxies and no longer worked.
 *  - NEW: SponsorBlock skipper (idea: Simple Sponsor Skipper). Sends only the first 4 hex chars of
 *         SHA-256(videoID) to sponsor.ajay.app. Toggle + category preset in settings.
 *  - NEW: Redirect-page skipper (idea: AdsBypasser / GoogleNoRedir): jumps past google.com/url and
 *         youtube.com/redirect interstitials.
 *  - NEW: Outbound link tracking-param stripping (utm_*, gclid, fbclid, srsltid, ...).
 *  - IMPROVED: Blocklist now also matches the visible domain (<cite>) because Google's 2026
 *         /goto?url=<encrypted> links hide the real href (see dont-track-me-google issue #67).
 *  - IMPROVED: Search URL cleaner keeps more functional params (pws, stick, kgmid, ...).
 *  - NEW (YouTube): autoplay-next off, hover-preview video paused (idea: lumynou5), search-results
 *         "sneaky recommendation" shelves hidden + optional reduced animations (idea: youtube-classic).
 *  - IMPROVED: one rAF-batched MutationObserver (idea: Linkify++ buffered queue).
 *
 * Known limit: a /goto link whose target is not in Google's page data (some News / "Latest posts"
 * results) stays a /goto link; the blocklist then falls back to the visible domain (<cite>).
 */

(() => {
'use strict';

if (window.__PRIVACY_YT_SUITE_LOADED__) return;
window.__PRIVACY_YT_SUITE_LOADED__ = true;

// ============================================================
// SHARED: Domain detection
// ============================================================
const ENV = Object.freeze({
    hostname: location.hostname,
    isYouTube: /(^|\.)youtube\.com$|(^|\.)youtube-nocookie\.com$/.test(location.hostname),
    isGoogleDomain: /\.google\.[a-z.]+$/.test(location.hostname) || location.hostname === 'news.google.com',
    // A regex on purpose, here and below: chats and Markdown pages turn a bare 'www....' string into a link.
    isYouTubeDesktop: /^www\.youtube\.com$/.test(location.hostname),
    isYouTubeMobile: location.hostname === 'm.youtube.com',
    isYouTubeMusic: location.hostname === 'music.youtube.com',
    isGoogleSearch: /^(www\.)?google\.[a-z.]+$/.test(location.hostname),
    isGoogleNews: location.hostname === 'news.google.com',
});
const SUITE_VERSION = '4.5.0';

// ============================================================
// SHARED: Frame guard
// The @match list also matches Google/YouTube iframes inside other pages: reCAPTCHA, the
// account/apps widgets (ogs.google.com), YouTube live chat. Nobody reads those as pages, and
// a gear, Papyrus or a region reload inside them only breaks them. Embedded YouTube players
// are the exception: they keep ad skipping + SponsorBlock. (@noframes would drop those too.)
// ============================================================
const IN_FRAME = (function () { try { return window.top !== window.self; } catch (e) { return true; } })();
const IS_YT_EMBED = ENV.isYouTube && /^\/embed\//.test(location.pathname);
if (IN_FRAME && !IS_YT_EMBED) return;

function _isGoogleSearchPath() {
    const p = location.pathname;
    return p === '/' || p === '/search' || p === '/webhp';
}

// ============================================================
// SHARED: Settings store (localStorage)
// ============================================================
const SETTINGS_KEY = '__pyt_suite_settings__';
const DEFAULT_SETTINGS = Object.freeze({
    region: '',
    regionEnabled: false,
    autoTheater: false,
    defaultSpeed: 1.0,
    gridColumns: 5,
    endlessGoogle: true,
    hoverPreviewBlock: true,
    adBlur: true,
    adSpeedUp: true,
    remainingTime: true,
    focusMode: false,
    hideComments: false,
    autoFullscreen: false,
    blockedSites: '',
    presetSocialMedia: false,
    papyrusFont: false,
    hideShorts: true,
    searchAsHome: true,
    sponsorBlock: true,
    sbCategories: 'recommended',
    disableAutoplay: true,
    cleanSearchShelves: true,
    hideAI: true,
    skipRedirectPages: true,
    cleanOutboundLinks: true,
    cleanYouTubeLinks: true,
    reduceMotion: false,
    youtubeEnabled: true,
    oldYouTubeUI: false,
    settingsVersion: 3,
});

function _loadSettings() {
    try {
        const stored = JSON.parse(localStorage.getItem(SETTINGS_KEY));
        if (stored && typeof stored === 'object') {
            const merged = {};
            for (const k in DEFAULT_SETTINGS) merged[k] = DEFAULT_SETTINGS[k];
            for (const k2 in stored) if (k2 in DEFAULT_SETTINGS) merged[k2] = stored[k2];
            // one-time migration: older saved configs had searchAsHome=false
            if (!stored.settingsVersion || stored.settingsVersion < 2) { merged.searchAsHome = true; merged.settingsVersion = 2; }
            // 4.2.0: Papyrus and focus mode (hidden recommendations) became opt-in. A saved config holds
            // every key, so the old "on" defaults look like choices: reset them once. Alt+P / Alt+F
            // (or the panel) turn them back on, and that save records version 3.
            if (!stored.settingsVersion || stored.settingsVersion < 3) { merged.papyrusFont = false; merged.focusMode = false; merged.settingsVersion = 3; }
            return merged;
        }
    } catch (e) {}
    return Object.assign({}, DEFAULT_SETTINGS);
}
function _saveSettings(s) {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (e) {}
}
let SUITE_SETTINGS = _loadSettings();
// "Enable on YouTube" off: leave every YouTube page alone except for the settings panel (Alt+S),
// which is how it gets switched back on. Read once, at load: the modules it gates start at
// document-start and cannot be undone live, so the setting applies on reload.
const YT_ON = ENV.isYouTube && SUITE_SETTINGS.youtubeEnabled !== false;

// ============================================================
// SHARED: Utilities
// ============================================================
const _idle = typeof requestIdleCallback === 'function' ? requestIdleCallback : function (cb) { setTimeout(cb, 1); };
function _safeRun(label, fn) {
    try { fn(); } catch (e) { console.error('[PrivacySuite] ' + label + ' error:', e); }
}
// At @run-at document-start the document may not have <html> yet (Violentmonkey/Firefox,
// Tampermonkey "instant" injection). 3.x appended blindly there, and the TypeError killed the
// whole script. Queue the work and run it the moment the root element is inserted. A
// MutationObserver fires as a microtask, i.e. before the page's first <script> runs.
const _rootQueue = [];
let _rootWatch = null;
function _whenRoot(fn) {
    if (document.documentElement) { fn(); return; }
    _rootQueue.push(fn);
    if (_rootWatch) return;
    _rootWatch = new MutationObserver(function () {
        if (!document.documentElement) return;
        _rootWatch.disconnect(); _rootWatch = null;
        while (_rootQueue.length) { try { _rootQueue.shift()(); } catch (e) { console.error('[PrivacySuite] deferred init error:', e); } }
    });
    _rootWatch.observe(document, { childList: true });
}
function _appendToHead(el) { _whenRoot(function () { (document.head || document.documentElement).appendChild(el); }); }
function _setRootClass(name, on) { _whenRoot(function () { document.documentElement.classList.toggle(name, !!on); }); }
function _visible(el) { return !!(el && el.isConnected && (el.offsetWidth || el.offsetHeight || el.getClientRects().length)); }

// Shortcut matcher that survives keyboard layouts: macOS Option+S types "ß", AZERTY Alt+1 types
// "&". Honour e.key when it is a plain letter/digit, else fall back to the physical key (e.code).
function _keyIs(e, ch) {
    const k = (e.key || '').toLowerCase();
    if (/^[a-z0-9]$/.test(k)) return k === ch;
    return e.code === 'Key' + ch.toUpperCase() || e.code === 'Digit' + ch || e.code === 'Numpad' + ch;
}


// ============================================================
// SHARED: Search blocklist parsing (settings counter + Module 12)
// ============================================================
const BLOCK_PRESETS = { socialMedia: ['facebook.com', 'instagram.com', 'youtube.com', 'tiktok.com', 'x.com', 'twitter.com'] };

// Accepts "example.com", "www.example.com", "https://example.com/path", "*://*.example.com/*".
function normalizeBlockedDomain(line) {
    const d = String(line || '').trim().toLowerCase()
        .replace(/^[a-z*][a-z0-9+.*-]*:\/\//, '')   // scheme, also uBlacklist's "*://"
        .replace(/^\/\//, '')
        .replace(/^\*\.?/, '')                     // "*." wildcard
        .replace(/[\/?#].*$/, '')                  // path, query, hash
        .replace(/:\d+$/, '')                      // port
        .replace(/^www\./, '');
    return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d) ? d : '';
}

// Unique domains, so the counter in the panel and the filter agree.
function buildBlocklist(text, usePreset) {
    const seen = new Set();
    String(text || '').split('\n').forEach(function (l) { const d = normalizeBlockedDomain(l); if (d) seen.add(d); });
    if (usePreset) BLOCK_PRESETS.socialMedia.forEach(function (d) { seen.add(d); });
    return Array.from(seen);
}


// ============================================================
// SHARED: Countries (region field in the settings + Module 7)
// ============================================================
// The countries YouTube accepts in gl=  (list: searchapi.io/docs/parameters/youtube/gl). Google Search
// takes any country, so the browser's own names (Intl.DisplayNames) fill in the rest, and add the names
// in the user's languages: "Maroc" works in a French browser. Nothing is looked up online.
const YT_COUNTRIES =
    'DZ Algeria|AR Argentina|AU Australia|AT Austria|AZ Azerbaijan|BH Bahrain|BD Bangladesh|BY Belarus|' +
    'BE Belgium|BO Bolivia|BA Bosnia and Herzegovina|BR Brazil|BG Bulgaria|KH Cambodia|CA Canada|CL Chile|' +
    'CO Colombia|CR Costa Rica|HR Croatia|CY Cyprus|CZ Czechia|DK Denmark|DO Dominican Republic|EC Ecuador|' +
    'EG Egypt|SV El Salvador|EE Estonia|FI Finland|FR France|GE Georgia|DE Germany|GH Ghana|GR Greece|' +
    'GT Guatemala|HN Honduras|HK Hong Kong|HU Hungary|IS Iceland|IN India|ID Indonesia|IQ Iraq|IE Ireland|' +
    'IL Israel|IT Italy|JM Jamaica|JP Japan|JO Jordan|KZ Kazakhstan|KE Kenya|KW Kuwait|LA Laos|LV Latvia|' +
    'LB Lebanon|LY Libya|LI Liechtenstein|LT Lithuania|LU Luxembourg|MY Malaysia|MT Malta|MX Mexico|' +
    'ME Montenegro|MA Morocco|NP Nepal|NL Netherlands|NZ New Zealand|NI Nicaragua|NG Nigeria|' +
    'MK North Macedonia|NO Norway|OM Oman|PK Pakistan|PA Panama|PG Papua New Guinea|PY Paraguay|PE Peru|' +
    'PH Philippines|PL Poland|PT Portugal|PR Puerto Rico|QA Qatar|RO Romania|RU Russia|SA Saudi Arabia|' +
    'SN Senegal|RS Serbia|SG Singapore|SK Slovakia|SI Slovenia|ZA South Africa|KR South Korea|ES Spain|' +
    'LK Sri Lanka|SE Sweden|CH Switzerland|TW Taiwan|TZ Tanzania|TH Thailand|TN Tunisia|TR Turkey|UG Uganda|' +
    'UA Ukraine|AE United Arab Emirates|GB United Kingdom|US United States|UY Uruguay|VE Venezuela|' +
    'VN Vietnam|YE Yemen|ZW Zimbabwe';
const COUNTRY_ALIASES = 'US USA|US America|US United States of America|GB UK|GB Great Britain|GB Britain|GB England|AE UAE|SA KSA|KR Korea|NL Holland|CZ Czech Republic';
const NOT_A_COUNTRY = /^(EU|EZ|UN|QO|XA|XB|ZZ)$/;     // codes the browser also names: European Union, "Unknown Region"...

// Spelling that does not matter: case, accents, spaces, punctuation, "&" or "and", a leading "the".
function _countryKey(name) {
    return String(name).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
        .replace(/&/g, 'and').replace(/^\s*the\s+/, '').replace(/[^\p{L}\p{N}]/gu, '');
}
let _countryIndex = null;
function countryIndex() {                             // built on first use: most pages never open the panel
    if (_countryIndex) return _countryIndex;
    const names = new Map(), codes = new Map();       // code -> name shown, name key -> code (first one wins)
    function add(code, name) {
        const key = _countryKey(name);
        if (key && !codes.has(key)) codes.set(key, code);
        if (!names.has(code)) names.set(code, name);
    }
    function addList(list) { list.split('|').forEach(function (e) { add(e.slice(0, 2), e.slice(3)); }); }
    addList(YT_COUNTRIES);
    const onYouTube = new Set(names.keys());
    addList(COUNTRY_ALIASES);
    const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    ['en'].concat(navigator.languages || []).forEach(function (lang) {
        try {
            const dn = new Intl.DisplayNames([lang], { type: 'region', fallback: 'none' });
            for (const a of AZ) for (const b of AZ) {
                const code = a + b, name = NOT_A_COUNTRY.test(code) ? '' : dn.of(code);
                // Retired codes are named too (DD = Germany): keep only a country's current code.
                if (name && new Intl.Locale('und-' + code).region === code) add(code, name);
            }
        } catch (e) {}
    });
    return (_countryIndex = { names: names, codes: codes, onYouTube: onYouTube });
}
// "Morocco", "maroc", "MA" or a picked suggestion "Morocco (MA)" -> "MA". '' when it is no country.
function resolveCountry(text) {
    const t = String(text || '').trim(), idx = countryIndex();
    const m = /^([a-z]{2})$/i.exec(t) || /\(([a-z]{2})\)$/i.exec(t);
    if (m && idx.names.has(m[1].toUpperCase())) return m[1].toUpperCase();
    return idx.codes.get(_countryKey(t)) || '';
}
function countryLabel(code) {
    const name = countryIndex().names.get(code);
    return name ? name + ' (' + code + ')' : '';
}


// ============================================================
// SHARED: Google redirect / tracking-link decoder (Module 1 + Module 12)
// NOTE: stringified into the page context by setupAggresiveUglyLinkPreventer(), so it must stay
// self-contained: no outside variables, plain ES2017.
// ============================================================
function getRealLinkFromGoogleUrl(a) {
    if (a.protocol !== 'https:' && a.protocol !== 'http:') return;
    var url, hn = a.hostname, pn = a.pathname;
    var googleHost = hn === location.hostname || /^www\.google\.com$/.test(hn);
    if (googleHost && (pn === '/url' || pn === '/local_url' || pn === '/searchurl/rr.html' || pn === '/linkredirect')) {
        url = /[?&](?:q|url|dest)=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]);
        url = /[?&](?:q|url)=((?:%2[Ff]|\/)[^&]+)/.exec(a.search); if (url) return a.origin + decodeURIComponent(url[1]);
        url = /[#&]url=(https?[:%][^&]+)/.exec(a.hash); if (url) return decodeURIComponent(url[1]);
    }
    // Google's encrypted result links (2026): /goto?url=CAES..., which becomes /url?...&url=CAES...
    // after a click. The token cannot be decrypted, but the page keeps each result's real URL in its
    // own data. Technique from Don't Track Me Google 4.30 (Rob--W, issue #67).
    if (googleHost) {
        var gotoUrl = null;
        if (pn === '/goto') gotoUrl = pn + a.search;
        else if (pn === '/url') { var gm = /[?&](url=CAES[^&#]+)/.exec(a.search); if (gm) gotoUrl = '/goto?' + gm[1]; }
        if (gotoUrl) { try { url = resolveGoto(gotoUrl); if (url) return url; } catch (e) {} }
    }
    if (hn === 'googleweblight.com' && pn === '/fp') { url = /[?&]u=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
    if (hn === 'news.google.com' && (pn.startsWith('/articles/') || pn.startsWith('/read/') || pn.startsWith('/rss/articles/'))) {
        var parts = pn.split('/'); var articleId = parts[parts.length - 1];
        if (articleId) {
            try {
                var b64 = articleId.replace(/-/g, '+').replace(/_/g, '/'); while (b64.length % 4) b64 += '=';
                var decoded = atob(b64); var idx = decoded.indexOf('\x68\x74\x74\x70'); if (idx !== -1) {
                    var u = ''; for (var i = idx; i < decoded.length; i++) { var code = decoded.charCodeAt(i); if (code < 32 || code > 126) break; u += decoded[i]; }
                    if (u.startsWith('http://') || u.startsWith('https://')) return u;
                }
            } catch (e) {}
        }
    }
    if (/^((www|m)\.)?youtube\.com$/.test(hn) && pn === '/redirect') { url = /[?&]q=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
    if (googleHost && pn === '/imgres') { url = /[?&]imgrefurl=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); url = /[?&]imgurl=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
    if (googleHost && pn.startsWith('/amp/s/')) { var ampUrl = pn.substring('/amp/s/'.length); if (ampUrl) return 'https://' + ampUrl + a.search + a.hash; }
    if (hn === 'scholar.google.com' && pn === '/scholar_url') { url = /[?&]url=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
    if (hn === 'translate.google.com' && pn === '/translate') { url = /[?&]u=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }

    function resolveGoto(gotoUrl) {
        function isReal(v) {
            if (typeof v !== 'string' || v.slice(0, 4) !== 'http') return false;
            try {
                var t = new URL(v);
                if (t.protocol !== 'https:' && t.protocol !== 'http:') return false;
                // A Google target is suspicious: /goto again, the homepage or a search page is not the result.
                if (t.hostname === location.hostname || /^www\.google\.com$/.test(t.hostname)) return t.pathname !== '/goto' && t.pathname !== '/' && t.pathname !== '/search';
                return true;
            } catch (e) { return false; }
        }
        // Result record layout (array of 33): [17] = the /goto URL; real URL at [32][3][0] (web result),
        // [32][2][5][1] (image result) or [32][11][7] (video / short video result).
        function fromRecord(r) {
            if (!r || r[17] !== gotoUrl) return null;
            var x = r[32], c;
            if (!x) return null;
            c = x[3] && x[3][0]; if (isReal(c)) return c;
            c = x[2] && x[2][5] && x[2][5][1]; if (isReal(c)) return c;
            c = x[11] && x[11][7]; if (isReal(c)) return c;
            return null;
        }
        var store = window.W_jd, found = null;
        if (store && typeof store === 'object') {
            var vals = Object.values(store);
            for (var i = 0; i < vals.length && !found; i++) {
                var v = vals[i];
                if (!Array.isArray(v)) continue;
                try { found = fromRecord(v); } catch (e) {}
                // Later on, a record lives inside an object stored under a Symbol key of an empty array
                // ([][Symbol()].Cr, .Ar ...). The property name is random, so enumerate the values.
                var syms = found ? [] : Object.getOwnPropertySymbols(v);
                for (var j = 0; j < syms.length && !found; j++) {
                    var o = v[syms[j]];
                    if (!o || typeof o !== 'object' || Array.isArray(o)) continue;
                    var inner = Object.values(o);
                    for (var k = 0; k < inner.length && !found; k++) {
                        if (Array.isArray(inner[k])) { try { found = fromRecord(inner[k]); } catch (e) {} }
                    }
                }
            }
        }
        if (found) return found;
        // Image results carry the landing page on an ancestor: div[data-docid][data-lpage].
        var holder = a.closest ? a.closest('[data-lpage]') : null;
        var lp = holder ? holder.getAttribute('data-lpage') : null;
        return isReal(lp) ? lp : null;
    }
}

// ============================================================
// SHARED: one MutationObserver for everybody
// ============================================================
const _sharedObserverCallbacks = [];
let _sharedObserver = null;
let _pendingMutations = [];
let _flushScheduled = false;
function registerMutationCallback(fn) {
    _sharedObserverCallbacks.push(fn);
    _startSharedObserver();
}
function _flushMutations() {
    _flushScheduled = false;
    const batch = _pendingMutations; _pendingMutations = [];
    for (let i = 0; i < _sharedObserverCallbacks.length; i++) {
        try { _sharedObserverCallbacks[i](batch); } catch (e) {}
    }
}
function _startSharedObserver() {
    if (_sharedObserver || !document.body) return;
    _sharedObserver = new MutationObserver(function (mutations) {
        // Buffer + flush once per frame (idea: Linkify++ queue) so busy pages don't run callbacks per mutation.
        for (let i = 0; i < mutations.length; i++) _pendingMutations.push(mutations[i]);
        if (_pendingMutations.length > 3000) _pendingMutations = _pendingMutations.slice(-3000);
        if (_flushScheduled) return;
        _flushScheduled = true;
        if (document.hidden || typeof requestAnimationFrame !== 'function') setTimeout(_flushMutations, 100);
        else requestAnimationFrame(_flushMutations);
    });
    _sharedObserver.observe(document.body, { childList: true, subtree: true });
}
if (document.body) _startSharedObserver();
else document.addEventListener('DOMContentLoaded', _startSharedObserver, { once: true });


// ============================================================
// GLOBAL: Settings panel + gear button (all matched pages)
// ============================================================
let _settingsOverlay = null;
let _gearButton = null;

const _globalStyleEl = document.createElement('style');
_globalStyleEl.id = '__pyt_suite_global_styles';
_globalStyleEl.textContent = `
#pyt-gear-btn { position: fixed; bottom: 24px; right: 24px; width: 46px; height: 46px; background: rgba(33,33,33,0.88); border: 1px solid rgba(255,255,255,0.12); border-radius: 50%; cursor: pointer; z-index: 99998; display: flex; align-items: center; justify-content: center; transition: transform .3s ease, background .3s ease, box-shadow .3s ease; box-shadow: 0 2px 12px rgba(0,0,0,0.35); opacity: .7; }
#pyt-gear-btn:hover { background: rgba(255,68,68,0.92); transform: rotate(90deg) scale(1.08); box-shadow: 0 4px 20px rgba(255,68,68,0.4); opacity: 1; }
#pyt-gear-btn svg { width: 22px; height: 22px; fill: #ccc; transition: fill .2s; }
#pyt-gear-btn:hover svg { fill: #fff; }
:fullscreen #pyt-gear-btn, .ytp-fullscreen #pyt-gear-btn { display: none !important; }

#pyt-settings-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); z-index: 2147483647; display: none; justify-content: center; align-items: center; font-family: 'Roboto', Arial, sans-serif; }
#pyt-settings-overlay.active { display: flex; }
#pyt-settings-panel { background: #212121; color: #eee; border-radius: 12px; padding: 28px 32px; min-width: 400px; max-width: 480px; max-height: 85vh; overflow-y: auto; box-shadow: 0 8px 32px rgba(0,0,0,0.5); }
.pyt-settings-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 20px; }
#pyt-settings-panel h2 { margin: 0; font-size: 18px; color: #ff4444; font-weight: 500; }
.pyt-setting-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #333; }
.pyt-setting-row:last-child { border-bottom: none; }
.pyt-setting-label { font-size: 14px; }
.pyt-setting-desc { font-size: 11px; color: #888; margin-top: 2px; }
.pyt-toggle { position: relative; width: 40px; height: 22px; cursor: pointer; flex-shrink: 0; }
.pyt-toggle input { opacity: 0; width: 0; height: 0; }
.pyt-toggle .slider { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: #555; border-radius: 22px; transition: .2s; }
.pyt-toggle .slider::before { content: ""; position: absolute; height: 16px; width: 16px; left: 3px; bottom: 3px; background: #ccc; border-radius: 50%; transition: .2s; }
.pyt-toggle input:checked + .slider { background: #ff4444; }
.pyt-toggle input:checked + .slider::before { transform: translateX(18px); background: #fff; }
.pyt-select { background: #333; color: #eee; border: 1px solid #555; border-radius: 4px; padding: 4px 8px; font-size: 13px; outline: none; }
.pyt-input { background: #333; color: #eee; border: 1px solid #555; border-radius: 4px; padding: 4px 8px; font-size: 13px; width: 150px; box-sizing: border-box; outline: none; }
.pyt-region-hint { font-size: 11px; color: #8ab4f8; margin-top: 4px; }
.pyt-region-hint.bad { color: #ff8a80; }
.pyt-save-btn { padding: 8px 28px; background: #ff4444; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; white-space: nowrap; }
.pyt-save-btn:hover { background: #cc3333; }
#pyt-settings-close { display: block; margin: 18px auto 0; }
#pyt-settings-close-top { flex-shrink: 0; padding: 6px 14px; font-size: 13px; }
.pyt-shortcut-hint { text-align: center; font-size: 11px; color: #666; margin-top: 12px; }
.pyt-section-title { font-size: 13px; color: #ff4444; text-transform: uppercase; letter-spacing: 1px; margin: 16px 0 6px 0; padding-top: 8px; border-top: 1px solid #444; }
.pyt-blocklist-textarea { width: 100%; min-height: 80px; max-height: 160px; background: #2a2a2a; color: #ddd; border: 1px solid #555; border-radius: 4px; padding: 8px; font-size: 12px; font-family: 'Consolas','Monaco',monospace; resize: vertical; outline: none; box-sizing: border-box; line-height: 1.5; }
.pyt-blocklist-textarea:focus { border-color: #ff4444; }
.pyt-blocklist-textarea::placeholder { color: #666; }
.pyt-preset-sites { font-size: 10px; color: #666; margin-top: 2px; }
.pyt-blocklist-count { font-size: 11px; color: #888; margin-top: 4px; }

/* === SEARCH-FOCUSED HOME PAGE === */
/* Class is only present while on "/" . Hide YouTube's whole browse view (feed, chips, shelves),
   and show our own fixed overlay that does not depend on YouTube's DOM structure. */
/* Nuclear but robust: while on the home page, hide EVERYTHING in <body> except our panel
   (works on desktop + mobile YouTube, whatever the feed's markup is). */
html.pyt-search-home body > *:not(#pyt-home-search):not(script):not(style) { display: none !important; }
html.pyt-search-home ytd-browse, html.pyt-search-home ytm-browse, html.pyt-search-home ytd-rich-grid-renderer { display: none !important; }
#pyt-home-search { display: none; }
html.pyt-search-home #pyt-home-search {
    display: flex; position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 2147483000;
    justify-content: center; align-items: flex-start; padding: 22vh 20px 0; box-sizing: border-box;
    background: var(--yt-spec-base-background, #fff);
}
html[dark].pyt-search-home #pyt-home-search { background: var(--yt-spec-base-background, #0f0f0f); }
.pyt-home-search-hint { position: fixed; bottom: 12px; right: 16px; font-size: 11px; color: #888; font-family: Roboto, Arial, sans-serif; }
.pyt-home-search-inner { text-align: center; max-width: 640px; width: 100%; }
.pyt-home-search-title { font-size: 34px; font-weight: 400; color: var(--yt-spec-text-primary, #0f0f0f); margin-bottom: 24px; letter-spacing: -0.5px; }
html[dark] .pyt-home-search-title { color: var(--yt-spec-text-primary, #f1f1f1); }
.pyt-home-search-form { display: flex; gap: 6px; background: var(--yt-spec-badge-chip-background, #f2f2f2); border: 1px solid var(--yt-spec-10-percent-layer, #ccc); border-radius: 40px; padding: 4px 4px 4px 20px; align-items: center; }
html[dark] .pyt-home-search-form { background: var(--yt-spec-badge-chip-background, #272727); }
.pyt-home-search-input { flex: 1; border: none; background: transparent; outline: none; font-size: 18px; padding: 12px 8px; color: var(--yt-spec-text-primary, #0f0f0f); font-family: inherit; }
html[dark] .pyt-home-search-input { color: var(--yt-spec-text-primary, #f1f1f1); }
.pyt-home-search-input::placeholder { color: var(--yt-spec-text-secondary, #606060); }
.pyt-home-search-btn { background: #065fd4; color: #fff; border: none; border-radius: 40px; padding: 12px 24px; font-size: 16px; font-weight: 500; cursor: pointer; font-family: inherit; }
.pyt-home-search-btn:hover { background: #0356b8; }
/* the feed, masthead and guide are hidden on the search-only home, so offer the usual exits */
.pyt-home-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 20px; }
.pyt-home-links a { padding: 7px 14px; border-radius: 18px; font-size: 14px; text-decoration: none; font-family: Roboto, Arial, sans-serif; color: var(--yt-spec-text-primary, #0f0f0f); background: var(--yt-spec-badge-chip-background, #f2f2f2); }
html[dark] .pyt-home-links a { color: var(--yt-spec-text-primary, #f1f1f1); background: var(--yt-spec-badge-chip-background, #272727); }
.pyt-home-links a:hover { background: var(--yt-spec-10-percent-layer, #e5e5e5); }
`;
_appendToHead(_globalStyleEl);

// --- Papyrus font ---
// Only where you read text: Google Search/News and YouTube. On Gmail, Docs, Maps... the forced
// 18px body broke the layouts. Icon fonts (Material Icons/Symbols, Google Symbols) draw icons from
// ligatures such as "search" or "close"; Papyrus on them turned every icon into a word.
const PAPYRUS_HERE = !IN_FRAME && (YT_ON || ENV.isGoogleNews || (ENV.isGoogleSearch && _isGoogleSearchPath()));
const _PAPYRUS_NOT_ICON = ':not([class*="material-icons"]):not([class*="material-symbols"]):not([class*="google-symbols"]):not([class*="google-material-icons"])';
function _papyrusSel(list) { return list.map(function (s) { return 'html.pyt-papyrus ' + s + _PAPYRUS_NOT_ICON; }).join(',\n'); }
const _papyrusStyleEl = document.createElement('style');
_papyrusStyleEl.id = '__pyt_papyrus_font';
_papyrusStyleEl.textContent = [
    _papyrusSel(['body', 'div', 'p', 'span', 'a', 'li', 'td', 'th', 'input', 'textarea', 'select', 'button',
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'label', 'cite', 'em', 'strong', 'blockquote', 'pre', 'code',
        'figcaption', 'article', 'section', 'header', 'footer', 'nav', 'aside', 'main']) + ' {',
    '    font-family: Papyrus, "Papyrus Condensed", fantasy !important;',
    '}',
    'html.pyt-papyrus body { font-size: 18px !important; line-height: 1.6 !important; }',
    'html.pyt-papyrus .g .VwiC3b, html.pyt-papyrus .g .IsZvec, html.pyt-papyrus .g .yXK7lf,',
    'html.pyt-papyrus .g .VwiC3b span, html.pyt-papyrus [data-sncf] { font-size: 16px !important; line-height: 1.5 !important; }',
    'html.pyt-papyrus h3, html.pyt-papyrus .LC20lb { font-size: 22px !important; }',
    _papyrusSel(['#video-title', '#title', 'yt-formatted-string', '.ytd-video-renderer', '.ytd-channel-name', '#info-strings', '#description']) + ' {',
    '    font-family: Papyrus, "Papyrus Condensed", fantasy !important;',
    '    font-size: 16px !important;',
    '}',
    '#pyt-settings-panel, #pyt-settings-panel * { font-family: "Roboto", Arial, sans-serif !important; }'
].join('\n');
if (PAPYRUS_HERE) _appendToHead(_papyrusStyleEl);

function applyPapyrusFont() {
    _setRootClass('pyt-papyrus', PAPYRUS_HERE && !!SUITE_SETTINGS.papyrusFont);
}
applyPapyrusFont();


function createSettingsPanel() {
    if (_settingsOverlay) return;
    _settingsOverlay = document.createElement('div');
    _settingsOverlay.id = 'pyt-settings-overlay';

    // DOM-API builder (no innerHTML on user-controlled values)
    function _el(tag, attrs, children) {
        const el = document.createElement(tag);
        if (attrs) for (const k in attrs) {
            if (k === 'textContent') el.textContent = attrs[k];
            else if (k === 'className') el.className = attrs[k];
            else el.setAttribute(k, attrs[k]);
        }
        if (children) for (const c of (Array.isArray(children) ? children : [children])) {
            if (typeof c === 'string') el.appendChild(document.createTextNode(c));
            else if (c) el.appendChild(c);
        }
        return el;
    }
    function toggle(id, checked) {
        const label = _el('label', { className: 'pyt-toggle' });
        const input = _el('input', { type: 'checkbox', id: id });
        if (checked) input.checked = true;
        label.appendChild(input);
        label.appendChild(_el('span', { className: 'slider' }));
        return label;
    }
    function settingRow(labelText, descText, control, ytOnlyFlag) {
        const row = _el('div', { className: 'pyt-setting-row' });
        if (ytOnlyFlag && !ENV.isYouTube) {
            row.style.opacity = '0.4';
            row.style.pointerEvents = 'none';
            row.title = 'YouTube only';
        }
        row.appendChild(_el('div', null, [
            _el('div', { className: 'pyt-setting-label', textContent: labelText }),
            _el('div', { className: 'pyt-setting-desc', textContent: descText })
        ]));
        row.appendChild(control);
        return row;
    }
    function sectionTitle(text) { return _el('div', { className: 'pyt-section-title', textContent: text }); }
    function selectInput(id, options, currentVal) {
        const sel = _el('select', { className: 'pyt-select', id: id });
        options.forEach(function (v) {
            const opt = _el('option', { value: String(v), textContent: v + (typeof v === 'number' && v >= 1 && id === 'pyt-speed' ? 'x' : '') });
            if (v == currentVal) opt.selected = true;
            sel.appendChild(opt);
        });
        return sel;
    }

    const panel = _el('div', { id: 'pyt-settings-panel' });
    // Save & Close is on the title line as well as at the bottom: the panel is long.
    const closeBtnTop = _el('button', { id: 'pyt-settings-close-top', className: 'pyt-save-btn', textContent: 'Save & Close' });
    panel.appendChild(_el('div', { className: 'pyt-settings-head' }, [_el('h2', { textContent: '⚡ Privacy & YouTube Suite v' + SUITE_VERSION }), closeBtnTop]));

    // Region & Search
    panel.appendChild(sectionTitle('Region & Search'));
    const regionControl = _el('div', { style: 'display:flex;gap:8px;align-items:center' });
    const regionInput = _el('input', { className: 'pyt-input', id: 'pyt-region', list: 'pyt-country-list', placeholder: 'Morocco or MA', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Country name or 2-letter code' });
    regionInput.value = countryLabel(resolveCountry(SUITE_SETTINGS.region));
    regionControl.appendChild(regionInput);
    regionControl.appendChild(_el('datalist', { id: 'pyt-country-list' }, Array.from(countryIndex().names.keys()).map(countryLabel)
        .sort(function (a, b) { return a.localeCompare(b); }).map(function (l) { return _el('option', { value: l }); })));
    const regionToggle = toggle('pyt-region-on', SUITE_SETTINGS.regionEnabled);
    regionControl.appendChild(regionToggle);
    const regionRow = settingRow('Region Override', 'Search Google and YouTube as if from this country: type its name or its 2-letter code (on a video page: reload to apply)', regionControl);
    regionRow.firstChild.appendChild(_el('div', { className: 'pyt-region-hint', id: 'pyt-region-hint' }));
    panel.appendChild(regionRow);
    panel.appendChild(settingRow('Endless Google Scroll', 'Auto-load next pages on Google Search (reload to apply)',
        toggle('pyt-endless', SUITE_SETTINGS.endlessGoogle)));

    // Blocklist
    panel.appendChild(sectionTitle('Search Blocklist'));
    const blocklistRow = _el('div', { className: 'pyt-setting-row', style: 'flex-direction:column;align-items:stretch;gap:8px' });
    blocklistRow.appendChild(_el('div', null, [
        _el('div', { className: 'pyt-setting-label', textContent: 'Block Sites from Google Results' }),
        _el('div', { className: 'pyt-setting-desc', textContent: 'One domain per line (e.g. facebook.com). Results linking to these domains will be hidden.' })
    ]));
    const blockedTextarea = _el('textarea', { className: 'pyt-blocklist-textarea', id: 'pyt-blocked-sites', placeholder: 'facebook.com\npinterest.com\nquora.com' });
    blockedTextarea.value = SUITE_SETTINGS.blockedSites || '';
    blocklistRow.appendChild(blockedTextarea);
    blocklistRow.appendChild(_el('div', { className: 'pyt-blocklist-count', id: 'pyt-blocked-count' }));
    panel.appendChild(blocklistRow);

    const presetRow = settingRow('Preset: Social Media', '', toggle('pyt-preset-social', SUITE_SETTINGS.presetSocialMedia));
    presetRow.querySelector('.pyt-setting-desc').replaceWith(
        _el('div', { className: 'pyt-preset-sites', textContent: BLOCK_PRESETS.socialMedia.join(', ') }));
    panel.appendChild(presetRow);

    // Appearance
    panel.appendChild(sectionTitle('Appearance'));
    panel.appendChild(settingRow('Papyrus Font (Alt+P)', 'Papyrus + bigger text on Google Search/News and YouTube. Off = the normal fonts',
        toggle('pyt-papyrus', SUITE_SETTINGS.papyrusFont)));

    // YouTube (both apply on reload: they act before YouTube starts)
    panel.appendChild(sectionTitle('YouTube'));
    panel.appendChild(settingRow('Enable on YouTube', 'Off = the suite leaves YouTube completely alone; Alt+S still opens this panel (reload to apply)',
        toggle('pyt-yt-enabled', SUITE_SETTINGS.youtubeEnabled !== false), true));
    panel.appendChild(settingRow('Old YouTube Layout', 'Pre-2022 look (square corners). Can break comments and recommendations on current YouTube (reload to apply)',
        toggle('pyt-old-ui', SUITE_SETTINGS.oldYouTubeUI), true));

    // Shorts & Home
    panel.appendChild(sectionTitle('Shorts & Home'));
    panel.appendChild(settingRow('Hide YouTube Shorts', 'Remove Shorts from feeds, search & sidebar + redirect /shorts/ URLs',
        toggle('pyt-hide-shorts', SUITE_SETTINGS.hideShorts), true));
    panel.appendChild(settingRow('Search-Focused Home Page', 'Replace home feed with a centered search bar',
        toggle('pyt-search-home', SUITE_SETTINGS.searchAsHome), true));

    // Playback
    panel.appendChild(sectionTitle('Playback'));
    panel.appendChild(settingRow('Auto Theater Mode', 'Open watch pages in theater mode',
        toggle('pyt-theater', SUITE_SETTINGS.autoTheater), true));
    panel.appendChild(settingRow('Auto Fullscreen', 'Enter fullscreen automatically on watch pages',
        toggle('pyt-fullscreen', SUITE_SETTINGS.autoFullscreen), true));
    panel.appendChild(settingRow('Default Playback Speed', 'Alt+1/2/3/4 for quick presets',
        selectInput('pyt-speed', [1, 1.25, 1.5, 1.75, 2, 3], SUITE_SETTINGS.defaultSpeed), true));
    panel.appendChild(settingRow('Remaining Time Display', 'Show time left (rate-adjusted) in player',
        toggle('pyt-remaining', SUITE_SETTINGS.remainingTime), true));

    // Focus & Layout
    panel.appendChild(sectionTitle('Focus & Layout'));
    panel.appendChild(settingRow('Focus Mode (Alt+F)', 'Hide the recommendations sidebar, end cards and end screens on watch pages',
        toggle('pyt-focus', SUITE_SETTINGS.focusMode), true));
    panel.appendChild(settingRow('Hide Comments', 'Hide the comments section on watch pages',
        toggle('pyt-hide-comments', SUITE_SETTINGS.hideComments), true));
    panel.appendChild(settingRow('Grid Columns', 'Videos per row on home/subscriptions',
        selectInput('pyt-grid', [3, 4, 5, 6], SUITE_SETTINGS.gridColumns), true));

    // Skip & Clean
    panel.appendChild(sectionTitle('Skip & Clean'));
    panel.appendChild(settingRow('SponsorBlock Skipper', 'Skip sponsor segments (sends a 4-char hash prefix of the video ID to sponsor.ajay.app)',
        toggle('pyt-sponsor', SUITE_SETTINGS.sponsorBlock), true));
    panel.appendChild(settingRow('SponsorBlock Categories', 'sponsor = ads only; recommended = + self-promo, intro, outro, preview, reminders',
        selectInput('pyt-sb-cats', ['sponsor', 'recommended', 'all'], SUITE_SETTINGS.sbCategories), true));
    panel.appendChild(settingRow('Autoplay Next Off', 'Turn off "Up next" autoplay (playlists still advance)',
        toggle('pyt-noautoplay', SUITE_SETTINGS.disableAutoplay), true));
    panel.appendChild(settingRow('Clean Search Results', 'Hide "people also watched" / recommendation shelves in YouTube search',
        toggle('pyt-clean-search', SUITE_SETTINGS.cleanSearchShelves), true));
    panel.appendChild(settingRow('Hide AI Features', 'Hide YouTube\'s AI video summaries, the "Ask" button and panel, and "Ask YouTube" in search',
        toggle('pyt-hide-ai', SUITE_SETTINGS.hideAI), true));
    panel.appendChild(settingRow('Reduce Animations', 'Hide click ripples and UI transitions for snappier navigation',
        toggle('pyt-reduce-motion', SUITE_SETTINGS.reduceMotion), true));

    // Links & Privacy
    panel.appendChild(sectionTitle('Links & Privacy'));
    panel.appendChild(settingRow('Skip Redirect Pages', 'Jump straight through google.com/url and youtube.com/redirect warning pages (you also skip Google\'s "leaving Google" safety check)',
        toggle('pyt-skip-redirect', SUITE_SETTINGS.skipRedirectPages)));
    panel.appendChild(settingRow('Strip Tracking From Outbound Links', 'Remove utm_*, gclid, fbclid, srsltid ... when you click external links',
        toggle('pyt-clean-links', SUITE_SETTINGS.cleanOutboundLinks)));
    panel.appendChild(settingRow('Clean YouTube Links', 'Remove &pp= (it encodes your search), &si= and &feature= from video links and the address bar, so a copied link is just watch?v=ID (t, list and index stay)',
        toggle('pyt-clean-yt-links', SUITE_SETTINGS.cleanYouTubeLinks), true));

    // Ads
    panel.appendChild(sectionTitle('Ad Handling'));
    panel.appendChild(settingRow('Blur Ads', 'Blur video during ad playback',
        toggle('pyt-adblur', SUITE_SETTINGS.adBlur), true));
    panel.appendChild(settingRow('Speed Up Ads (16x)', 'Fast-forward non-skippable ads',
        toggle('pyt-adspeed', SUITE_SETTINGS.adSpeedUp), true));
    panel.appendChild(settingRow('Block Hover Previews', 'Stop auto-playing thumbnails on hover',
        toggle('pyt-hover', SUITE_SETTINGS.hoverPreviewBlock), true));

    const closeBtn = _el('button', { id: 'pyt-settings-close', className: 'pyt-save-btn', textContent: 'Save & Close' });
    panel.appendChild(closeBtn);
    panel.appendChild(_el('div', { className: 'pyt-shortcut-hint', textContent: 'Alt+S or Ctrl+? = settings · Alt+P = papyrus · Alt+F = focus (hide recommendations) · Alt+1‑4 = speed' }));

    _settingsOverlay.appendChild(panel);
    document.documentElement.appendChild(_settingsOverlay);

    _settingsOverlay.addEventListener('click', function (e) { if (e.target === _settingsOverlay) saveAndCloseSettings(); });
    closeBtn.addEventListener('click', saveAndCloseSettings);
    closeBtnTop.addEventListener('click', saveAndCloseSettings);
    // Naming a country is asking for it: switch the override on (and off when the field is emptied).
    regionInput.addEventListener('input', function () {
        const on = regionToggle.querySelector('input');
        if (resolveCountry(regionInput.value)) on.checked = true;
        else if (!regionInput.value.trim()) on.checked = false;
        _updateRegionHint();
    });
    regionInput.addEventListener('focus', function () { regionInput.select(); });   // else the list only offers the country already there
    regionToggle.addEventListener('change', _updateRegionHint);
    _updateRegionHint();
    blockedTextarea.addEventListener('input', _updateBlockedCount);
    const presetSocialToggle = panel.querySelector('#pyt-preset-social');
    if (presetSocialToggle) presetSocialToggle.addEventListener('change', _updateBlockedCount);
    _updateBlockedCount();
}

function saveAndCloseSettings() {
    const $ = function (id) { return document.getElementById(id); };
    const regionBefore = activeRegion();
    const country = $('pyt-region').value.trim(), countryCode = resolveCountry(country);
    const countryUnknown = !!country && !countryCode;
    if (!countryUnknown) SUITE_SETTINGS.region = countryCode;      // a name nobody knows keeps the saved country
    SUITE_SETTINGS.regionEnabled = $('pyt-region-on').checked;
    SUITE_SETTINGS.endlessGoogle = $('pyt-endless').checked;
    SUITE_SETTINGS.blockedSites = ($('pyt-blocked-sites').value || '').trim();
    SUITE_SETTINGS.presetSocialMedia = $('pyt-preset-social').checked;
    SUITE_SETTINGS.papyrusFont = $('pyt-papyrus').checked;
    SUITE_SETTINGS.hideShorts = $('pyt-hide-shorts').checked;
    SUITE_SETTINGS.searchAsHome = $('pyt-search-home').checked;
    SUITE_SETTINGS.autoTheater = $('pyt-theater').checked;
    SUITE_SETTINGS.autoFullscreen = $('pyt-fullscreen').checked;
    SUITE_SETTINGS.defaultSpeed = parseFloat($('pyt-speed').value) || 1;
    SUITE_SETTINGS.remainingTime = $('pyt-remaining').checked;
    SUITE_SETTINGS.focusMode = $('pyt-focus').checked;
    SUITE_SETTINGS.hideComments = $('pyt-hide-comments').checked;
    SUITE_SETTINGS.youtubeEnabled = $('pyt-yt-enabled').checked;
    SUITE_SETTINGS.oldYouTubeUI = $('pyt-old-ui').checked;
    SUITE_SETTINGS.gridColumns = parseInt($('pyt-grid').value) || 5;
    SUITE_SETTINGS.adBlur = $('pyt-adblur').checked;
    SUITE_SETTINGS.adSpeedUp = $('pyt-adspeed').checked;
    SUITE_SETTINGS.hoverPreviewBlock = $('pyt-hover').checked;
    SUITE_SETTINGS.sponsorBlock = $('pyt-sponsor').checked;
    SUITE_SETTINGS.sbCategories = $('pyt-sb-cats').value || 'recommended';
    SUITE_SETTINGS.disableAutoplay = $('pyt-noautoplay').checked;
    SUITE_SETTINGS.cleanSearchShelves = $('pyt-clean-search').checked;
    SUITE_SETTINGS.hideAI = $('pyt-hide-ai').checked;
    SUITE_SETTINGS.reduceMotion = $('pyt-reduce-motion').checked;
    SUITE_SETTINGS.skipRedirectPages = $('pyt-skip-redirect').checked;
    SUITE_SETTINGS.cleanOutboundLinks = $('pyt-clean-links').checked;
    SUITE_SETTINGS.cleanYouTubeLinks = $('pyt-clean-yt-links').checked;
    _saveSettings(SUITE_SETTINGS);

    applyPapyrusFont();
    // Modules live inside this IIFE; they listen for this event to re-apply settings.
    document.dispatchEvent(new CustomEvent('pyt-settings-changed'));

    // Everything else is saved, but don't close on a country that was not understood: say so.
    if (countryUnknown) { _updateRegionHint(); $('pyt-region').focus(); return; }
    if (_settingsOverlay) _settingsOverlay.classList.remove('active');
    applyRegionNow(regionBefore);
}

function toggleSettingsPanel() {
    if (!_settingsOverlay) createSettingsPanel();
    _settingsOverlay.classList.toggle('active');
    if (_settingsOverlay.classList.contains('active')) _updateBlockedCount();
}

// The line under the region field: which code the text stands for.
function _updateRegionHint() {
    const el = document.getElementById('pyt-region-hint');
    if (!el) return;
    const text = document.getElementById('pyt-region').value.trim(), code = resolveCountry(text);
    el.classList.toggle('bad', !!text && !code);
    if (!text) el.textContent = '';
    else if (!code) el.textContent = 'No country called "' + text + '". Pick one from the list, or clear the field.';
    else el.textContent = countryLabel(code) + ': ' + (document.getElementById('pyt-region-on').checked ? 'gl=' + code + ' is added to your searches' : 'switched off')
        + (countryIndex().onYouTube.has(code) ? '' : ' (Google only: not a YouTube country)');
}

function _updateBlockedCount() {
    const el = document.getElementById('pyt-blocked-count');
    if (!el) return;
    const textarea = document.getElementById('pyt-blocked-sites');
    const presetToggle = document.getElementById('pyt-preset-social');
    // Same parser as the filter itself, so duplicates and the 6-entry preset are counted once each
    // (3.x added a hard-coded 5 to the raw line count).
    const total = buildBlocklist(textarea ? textarea.value : SUITE_SETTINGS.blockedSites,
        presetToggle ? presetToggle.checked : SUITE_SETTINGS.presetSocialMedia).length;
    el.textContent = total > 0 ? total + ' domain' + (total > 1 ? 's' : '') + ' blocked' : 'No domains blocked';
}

// --- Floating gear: Google Search pages only ---
// Elsewhere (Gmail, Maps, Drive, Docs) a fixed button in the corner sits on top of the app's own
// controls; Alt+S / Ctrl+? open the panel on every matched page anyway.
const GEAR_HERE = !IN_FRAME && ENV.isGoogleSearch && _isGoogleSearchPath();
const GEAR_PATH = 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z';

// createElementNS instead of innerHTML: pages with Trusted Types (Gmail, Docs...) reject any
// innerHTML string, and 3.x threw that TypeError every 300 ms, forever.
function _buildGearSvg() {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', GEAR_PATH);
    svg.appendChild(path);
    return svg;
}

function createGearButton() {
    if (!GEAR_HERE) return true;
    if (document.getElementById('pyt-gear-btn')) return true;
    if (!document.body) return false;
    _gearButton = document.createElement('div');
    _gearButton.id = 'pyt-gear-btn';
    _gearButton.title = 'Suite Settings (Alt+S)';
    _gearButton.appendChild(_buildGearSvg());
    _gearButton.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
        toggleSettingsPanel();
    });
    document.body.appendChild(_gearButton);
    return true;
}

let _gearPollTimer = !GEAR_HERE ? null : setInterval(function () {
    if (!document.body) return;
    let done = true;
    try { done = createGearButton(); } catch (e) { console.warn('[PrivacySuite] gear button failed:', e); }   // never retry an exception 3x a second
    if (!done) return;
    clearInterval(_gearPollTimer);
    // slow watchdog in case Google removes it
    setInterval(function () { if (!document.getElementById('pyt-gear-btn')) { try { createGearButton(); } catch (e) {} } }, 5000);
}, 300);

// --- Global keyboard handler (capture phase) ---
function handleGlobalKeys(e) {
    const t = e.target || {};
    const typing = t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable;

    // Settings shortcuts work everywhere (even inside the home search box)
    if (e.altKey && !e.ctrlKey && !e.metaKey && _keyIs(e, 's')) {
        e.preventDefault(); e.stopPropagation(); toggleSettingsPanel(); return;
    }
    if (e.ctrlKey && (e.key === '?' || (e.shiftKey && (e.key === '/' || e.code === 'Slash')))) {
        e.preventDefault(); e.stopPropagation(); toggleSettingsPanel(); return;
    }
    if (e.key === 'Escape' && _settingsOverlay && _settingsOverlay.classList.contains('active')) {
        e.preventDefault(); e.stopPropagation(); saveAndCloseSettings(); return;
    }
    if (typing) return;
    if (PAPYRUS_HERE && e.altKey && !e.ctrlKey && !e.metaKey && _keyIs(e, 'p')) {
        e.preventDefault(); e.stopPropagation();
        SUITE_SETTINGS.papyrusFont = !SUITE_SETTINGS.papyrusFont;
        _saveSettings(SUITE_SETTINGS);
        applyPapyrusFont();
        return;
    }
}
if (!IN_FRAME) document.addEventListener('keydown', handleGlobalKeys, true);


// ============================================================
// MODULE 7: REGION SETTER
// ============================================================
// The country in force, as a 2-letter code ('' = none or switched off).
function activeRegion() {
    const r = SUITE_SETTINGS.regionEnabled ? String(SUITE_SETTINGS.region || '').toUpperCase() : '';
    return /^[A-Z]{2}$/.test(r) ? r : '';
}
// This page's address with gl= set to that country, or null if it is already right (or the page
// takes no region). `before` = the country in force until now: its gl= goes when the override does.
function regionUrl(before) {
    if (IN_FRAME) return null;           // an embedded player reloaded with &gl= gains nothing
    if (!YT_ON && !(ENV.isGoogleSearch && location.pathname.startsWith('/search'))) return null;
    const url = new URL(location.href), region = activeRegion();
    const current = (url.searchParams.get('gl') || '').toUpperCase();
    if (region) { if (current === region) return null; url.searchParams.set('gl', region); }
    else { if (!before || current !== before) return null; url.searchParams.delete('gl'); }
    return url.href;
}
// Called on Save: redo the open search with the new country. Not on a video, which would start over.
function applyRegionNow(before) {
    if (activeRegion() === before || (ENV.isYouTube && location.pathname === '/watch')) return;
    const target = regionUrl(before);
    if (target) location.replace(target);
}
_safeRun('Module7:RegionSetter', function () {
    const target = regionUrl('');
    if (!target) return;
    // Loop guard, in case the site drops gl= again: never reload the same address twice within 10 s,
    // nor any address more than 3 times. (Until 4.3.0 it remembered only the path, "/search", so the
    // second search in a tab never got its country.)
    const KEY = '__pyt_region_reloads', now = Date.now();
    let recent = [];
    try { recent = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) {}
    recent = recent.filter(function (r) { return now - r[1] < 10000; });
    if (recent.length >= 3 || recent.some(function (r) { return r[0] === location.href; })) return;
    recent.push([location.href, now]);
    sessionStorage.setItem(KEY, JSON.stringify(recent));
    location.replace(target);
});


// ============================================================
// MODULE 11: GOOGLE SEARCH URL CLEANER (whitelist of functional params)
// ============================================================
_safeRun('Module11:SearchURLCleaner', function () {
    if (!ENV.isGoogleSearch || location.pathname !== '/search') return;

    const KEEP = ['q', 'tbm', 'tbs', 'start', 'num', 'hl', 'gl', 'lr', 'cr', 'safe', 'nfpr', 'filter', 'udm', 'pws', 'stick', 'kgmid', 'near', 'll', 'z', 'spn', 'output', 'cites',
        'as_sitesearch', 'as_q', 'as_epq', 'as_oq', 'as_eq', 'as_dt', 'as_filetype'];
    const url = new URL(location.href);
    const params = url.searchParams;
    if (params.toString().split('&').length <= 1) return;
    // AI Mode keeps its conversation state in extra params (aep, mstk, ...); stripping them breaks it.
    if (params.get('udm') === '50') return;

    const toRemove = [];
    params.forEach(function (value, key) { if (KEEP.indexOf(key) === -1) toRemove.push(key); });
    if (toRemove.length === 0) return;
    for (let j = 0; j < toRemove.length; j++) params.delete(toRemove[j]);

    const cleanUrl = url.pathname + '?' + params.toString() + url.hash;
    if (cleanUrl === location.pathname + location.search + location.hash) return;
    if (history.replaceState) history.replaceState(null, '', cleanUrl);
    else location.replace(cleanUrl);
});


// ============================================================
// MODULE 13: REDIRECT-PAGE SKIPPER
// Idea: AdsBypasser ("skip continue pages") + GoogleNoRedir.
// google.com/url?q=... and youtube.com/redirect?q=... are warning/interstitial pages
// whose only job is to hold the destination. Jump straight to it.
// ============================================================
_safeRun('Module13:RedirectSkipper', function () {
    if (!SUITE_SETTINGS.skipRedirectPages) return;
    const p = location.pathname;
    const q = new URLSearchParams(location.search);
    let target = null;
    if ((ENV.isGoogleSearch || ENV.isGoogleDomain) && p === '/url') target = q.get('q') || q.get('url');
    else if (YT_ON && p === '/redirect') target = q.get('q');
    if (!target || !/^https?:\/\//i.test(target)) return;
    try {
        const t = new URL(target);
        // never loop back into another redirect page of the same host
        if (t.hostname === location.hostname && (t.pathname === '/url' || t.pathname === '/redirect')) return;
        location.replace(t.href);
    } catch (e) {}
});


// ============================================================
// MODULE 12: GOOGLE SEARCH BLOCKLIST
// ============================================================
if (ENV.isGoogleSearch) {
_safeRun('Module12:SearchBlocklist', function () {
    if (location.pathname !== '/search') return;

    const RESULT_SELECTORS = '.g, .MjjYud, .tF2Cxc, video-voyager, .pkG3hd, .ct3b9e, .WlydOe, .SoaBEf, .JJZKK, [data-hveid]';

    function isBlockedHost(hostname, blocklist) {
        for (let i = 0; i < blocklist.length; i++)
            if (hostname === blocklist[i] || hostname.endsWith('.' + blocklist[i])) return true;
        return false;
    }

    function isBlockedUrl(href, blocklist) {
        if (!href) return false;
        try { return isBlockedHost(new URL(href).hostname.toLowerCase().replace(/^www\./, ''), blocklist); }
        catch (e) { return false; }
    }

    // Google's /goto?url=<encrypted> links hide the real href, so also read the DOMAIN SHOWN in the result
    // (the <cite> breadcrumb, e.g. "https://example.com > path"). Same workaround uBlacklist adopted.
    function domainFromCite(text) {
        const m = /^\s*(?:[a-z][a-z0-9+.-]*:\/\/)?([a-z0-9-]+(?:\.[a-z0-9-]+)+)/i.exec(text || '');
        return m ? m[1].toLowerCase().replace(/^www\./, '') : null;
    }

    function hideResult(el) {
        if (el.dataset.pytBlocked) return;
        el.dataset.pytBlocked = '1';
        el.style.setProperty('display', 'none', 'important');
    }

    function unhideAll() {
        const hidden = document.querySelectorAll('[data-pyt-blocked]');
        for (let i = 0; i < hidden.length; i++) {
            hidden[i].removeAttribute('data-pyt-blocked');
            hidden[i].style.removeProperty('display');
        }
    }

    function findHideTarget(block) {
        let target = block;
        if (block.classList.contains('g') && block.parentElement && block.parentElement.classList.contains('MjjYud')) target = block.parentElement;
        if (block.tagName === 'VIDEO-VOYAGER' && block.parentElement && block.parentElement.getAttribute('data-hveid')) target = block.parentElement;
        return target;
    }

    // Where a result link really goes: /url?q=... (relative or absolute), /imgres, AMP and the
    // encrypted /goto links all go through the shared decoder. Links to Google's own search
    // pages (and /goto tokens it cannot resolve) say nothing about the result's site.
    const _gotoCache = new Map();
    function realHref(a) {
        const raw = a.getAttribute('href');
        if (!raw || raw.charAt(0) === '#') return null;
        if (_gotoCache.has(raw)) return _gotoCache.get(raw);
        let out = null;
        try { out = getRealLinkFromGoogleUrl(a) || null; } catch (e) {}
        if (out) {
            if (a.pathname === '/goto') { if (_gotoCache.size > 500) _gotoCache.clear(); _gotoCache.set(raw, out); }   // the W_jd scan is the costly part
            return out;
        }
        const own = a.hostname === location.hostname || /^www\.google\.com$/.test(a.hostname);
        if (own && /^\/(search|webhp|goto|url)$/.test(a.pathname)) return null;
        return a.href;
    }

    function scanResults(root) {
        const blocklist = buildBlocklist(SUITE_SETTINGS.blockedSites, SUITE_SETTINGS.presetSocialMedia);
        if (blocklist.length === 0) return;

        // Strategy 1: known result containers
        const blocks = root.querySelectorAll(RESULT_SELECTORS);
        for (let i = 0; i < blocks.length; i++) {
            const block = blocks[i];
            if (block.dataset.pytBlocked) continue;
            const links = block.querySelectorAll('a[href]');
            for (let j = 0; j < links.length; j++) {
                const href = realHref(links[j]);
                if (href && isBlockedUrl(href, blocklist)) { hideResult(findHideTarget(block)); break; }
            }
        }

        // Strategy 1b: visible domain in <cite> (works even when hrefs are encrypted /goto tokens)
        const cites = root.querySelectorAll('cite');
        for (let c = 0; c < cites.length; c++) {
            const dom = domainFromCite(cites[c].textContent);
            if (!dom || !isBlockedHost(dom, blocklist)) continue;
            const holder = cites[c].closest(RESULT_SELECTORS);
            if (holder) hideResult(findHideTarget(holder));
        }

        // Strategy 2: broad sweep for stray links
        const allLinks = root.querySelectorAll('a[href]');
        for (let k = 0; k < allLinks.length; k++) {
            const aHref = realHref(allLinks[k]);
            if (!aHref || !isBlockedUrl(aHref, blocklist)) continue;
            const container = allLinks[k].closest(RESULT_SELECTORS);
            if (container) { hideResult(findHideTarget(container)); continue; }
            let el = allLinks[k].parentElement;
            for (let depth = 0; el && depth < 6; depth++) {
                if (el.getAttribute('data-hveid') || el.getAttribute('data-ved') ||
                    (el.offsetHeight > 40 && el.offsetWidth > 200 && el.children.length >= 2)) {
                    hideResult(el); break;
                }
                el = el.parentElement;
            }
        }
    }

    function init() {
        scanResults(document);
        let scanTimer = null;
        registerMutationCallback(function () {
            if (scanTimer) clearTimeout(scanTimer);
            scanTimer = setTimeout(function () { scanTimer = null; scanResults(document); }, 150);
        });
        // Live update when the settings panel is saved
        document.addEventListener('pyt-settings-changed', function () { unhideAll(); scanResults(document); });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
});
}


// ============================================================
// MODULE 1: GOOGLE ANTI-TRACK (Don't Track Me Google v4.30+)
// ============================================================
_safeRun('Module1:GoogleAntiTrack', function () {
if (ENV.isYouTube && !YT_ON) return;        // "Enable on YouTube" off

document.addEventListener('mousedown', handlePointerPress, true);
document.addEventListener('touchstart', handlePointerPress, { capture: true, passive: true });
document.addEventListener('click', handleClick, true);
document.addEventListener('contextmenu', handlePointerPress, true);   // clean before "Copy link address"
document.addEventListener('auxclick', handlePointerPress, true);      // middle-click
let scriptCspNonce;
let needsCspNonce = typeof browser !== 'undefined';
const preferenceObservers = [];
// Must be declared BEFORE setupAggresiveUglyLinkPreventer() runs (let/const are not hoisted like var;
// v3.4.0-3.6.x threw a ReferenceError here and the page-context link/tracking protection never loaded).
let forceNoReferrer = true;
let noping = true;
let stripAiOverviews = false;
// The page-world hook is a <script> that must run (and be checked) synchronously, so wait for <html>.
_whenRoot(setupAggresiveUglyLinkPreventer);


if (typeof chrome == 'object' && chrome.storage) {
    (chrome.storage.sync || chrome.storage.local).get({
        forceNoReferrer: true, referrerPolicy: 'no-referrer', noping: true, stripAiOverviews: false,
    }, function (items) {
        if (items) {
            if (items.referrerPolicy === '') items.forceNoReferrer = false;
            forceNoReferrer = items.forceNoReferrer; noping = items.noping; stripAiOverviews = items.stripAiOverviews;
            callPreferenceObservers();
        }
    });
    chrome.storage.onChanged.addListener(function (changes) {
        if (changes.forceNoReferrer) forceNoReferrer = changes.forceNoReferrer.newValue;
        if (changes.noping) noping = changes.noping.newValue;
        if (changes.stripAiOverviews) stripAiOverviews = changes.stripAiOverviews.newValue;
        callPreferenceObservers();
    });
}

(function maybeStripAiOverviews() {
    if (!stripAiOverviews || !ENV.isGoogleSearch || location.pathname !== '/search') return;
    const params = new URLSearchParams(location.search);
    if (!params.has('udm')) { params.set('udm', '14'); location.replace(location.pathname + '?' + params.toString() + location.hash); }
})();

function callImmediatelyAndOnPreferenceUpdate(callback) { callback(); preferenceObservers.push(callback); }
function callPreferenceObservers() { for (let i = 0; i < preferenceObservers.length; i++) preferenceObservers[i](); }
function getReferrerPolicy() { return forceNoReferrer ? 'origin' : ''; }
function updateReferrerPolicy(a) { if (a.referrerPolicy === 'no-referrer') return; const rp = getReferrerPolicy(); if (rp) a.referrerPolicy = rp; }

// --- Outbound tracking-parameter stripping (idea: Google Search Direct Links script's sanitizer list) ---
const TRACK_PARAMS = new Set(['gclid', 'gclsrc', 'dclid', 'fbclid', 'msclkid', 'twclid', 'ttclid', 'yclid', 'ycrid', 'epik',
    'rdt_cid', 'li_fat_id', 'gad_source', 'gbraid', 'wbraid', 'gad_campaignid', 'srsltid', 'igsh', 'igshid',
    'ref_src', 'ref_url', 'twsrc', 'twcamp', 'twgr', '_ga', '_gl', 'mc_cid', 'mc_eid', '_hsenc', '_hsmi', 'mkt_tok', 'y_source']);
const FIRST_PARTY_HOST = /(^|\.)(google\.[a-z.]+|youtube\.com|youtube-nocookie\.com|gstatic\.com|googleusercontent\.com)$/;

function stripTrackingParams(href) {
    try {
        const u = new URL(href);
        if (u.protocol !== 'http:' && u.protocol !== 'https:') return href;
        let changed = false;
        Array.from(u.searchParams.keys()).forEach(function (k) {
            if (TRACK_PARAMS.has(k) || k.indexOf('utm_') === 0) { u.searchParams.delete(k); changed = true; }
        });
        return changed ? u.toString() : href;
    } catch (e) { return href; }
}

function cleanAnchorExtras(a) {
    if (!SUITE_SETTINGS.cleanOutboundLinks) return;
    if (!a.hostname || a.hostname === location.hostname || FIRST_PARTY_HOST.test(a.hostname)) return;
    const c = stripTrackingParams(a.href);
    if (c !== a.href) a.href = c;
}

function handlePointerPress(e) {
    let a = e.target; while (a && !a.href) a = a.parentElement; if (!a) return;
    const inlineMousedown = a.getAttribute('onmousedown');
    if (inlineMousedown && /\ba?rwt\(/.test(inlineMousedown)) { a.removeAttribute('onmousedown'); a.removeAttribute('ping'); e.stopImmediatePropagation(); }
    const inlineTouchstart = a.getAttribute('ontouchstart');
    if (inlineTouchstart && /\ba?rwt\(/.test(inlineTouchstart)) a.removeAttribute('ontouchstart');
    const inlineClick = a.getAttribute('onclick');
    if (inlineClick && /\ba?rwt\(/.test(inlineClick)) a.removeAttribute('onclick');
    if (noping) a.removeAttribute('ping');
    let realLink = getRealLinkFromGoogleUrl(a);
    if (realLink) { a.href = realLink; realLink = getRealLinkFromGoogleUrl(a); if (realLink) a.href = realLink; }
    else if (isGoogleGotoLink(a)) {
        // Still encrypted. If this script runs in an isolated world (some managers/browsers), it
        // cannot see Google's window.W_jd; the page-world hook can. Ask it, synchronously, to
        // re-resolve (same bridge as Don't Track Me Google's dtmg_sync_fixup_goto_url).
        try { a.dispatchEvent(new CustomEvent('pyt_sync_fixup_goto_url', { bubbles: true })); } catch (err) {}
    }
    if (a.dataset && a.dataset.ved) a.removeAttribute('data-ved');
    try { cleanAnchorExtras(a); } catch (err) {}
    updateReferrerPolicy(a);
    if (e.eventPhase === Event.CAPTURING_PHASE) { const eo = { capture: false, once: true }; a.addEventListener(e.type, handlePointerPress, eo); document.addEventListener(e.type, handlePointerPress, eo); }
}

function isGoogleGotoLink(a) {
    if (a.hostname !== location.hostname && !/^www\.google\.com$/.test(a.hostname)) return false;
    return a.pathname === '/goto' || (a.pathname === '/url' && /[?&]url=CAES/.test(a.search));
}

const safelistDomains = /\.(zoom\.us|teams\.microsoft\.com|teams\.live\.com|webex\.com|gotomeeting\.com|whereby\.com)$/;

function handleClick(e) {
    if (e.button !== 0) return;
    let a = e.target; while (a && !a.href) a = a.parentElement; if (!a) return;
    if (a.dataset && a.dataset.url) { const realLink = getSanitizedIntentUrl(a.dataset.url); if (realLink) a.dataset.url = realLink; }
    if (!location.hostname.startsWith('mail.')) return;
    if (a.origin === location.origin) return;
    if (a.protocol !== 'http:' && a.protocol !== 'https:' && a.protocol !== 'ftp:') return;
    if (safelistDomains.test(a.hostname)) return;
    if (a.target === '_blank') { e.stopPropagation(); updateReferrerPolicy(a); }
}

function decodeGoogleNewsUrl(articleId) {
    try {
        let b64 = articleId.replace(/-/g, '+').replace(/_/g, '/'); while (b64.length % 4) b64 += '=';
        const decoded = atob(b64); const idx = decoded.indexOf('\x68\x74\x74\x70'); if (idx === -1) return;
        let url = ''; for (let i = idx; i < decoded.length; i++) { const code = decoded.charCodeAt(i); if (code < 32 || code > 126) break; url += decoded[i]; }
        if (url.startsWith('http://') || url.startsWith('https://')) return url;
    } catch (e) {}
}

// getRealLinkFromGoogleUrl() lives in the SHARED section (Module 12 uses it too).

function getSanitizedIntentUrl(intentUrl) {
    if (!intentUrl.startsWith('intent:')) return;
    const BFU = ';S.browser_fallback_url='; let is = intentUrl.indexOf(BFU); if (is === -1) return;
    is += BFU.length; let ie = intentUrl.indexOf(';', is); ie = ie === -1 ? intentUrl.length : ie;
    const url = decodeURIComponent(intentUrl.substring(is, ie)); const realUrl = getRealLinkFromGoogleUrl(newURL(url)); if (!realUrl) return;
    return intentUrl.substring(0, is) + encodeURIComponent(realUrl) + intentUrl.substring(ie);
}

function setScriptContent(script, code) {
    const pageWindow = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window;
    try { if (pageWindow.trustedTypes && pageWindow.trustedTypes.createPolicy) { const policy = pageWindow.trustedTypes.createPolicy('dont-track-me-google-' + Math.random().toString(36).slice(2), { createScript: function (s) { return s; } }); script.textContent = policy.createScript(code); return; } } catch (e) {}
    script.textContent = code;
}

function setupAggresiveUglyLinkPreventer() {
    const s = document.createElement('script');
    if (getScriptCspNonce()) s.setAttribute('nonce', scriptCspNonce);
    else if (document.readyState !== 'complete' && needsCspNonce) { findScriptCspNonce(setupAggresiveUglyLinkPreventer); return; }
    setScriptContent(s, '(' + function (getRealLinkFromGoogleUrl) {
        var proto = HTMLAnchorElement.prototype;
        var hrefProp = Object.getOwnPropertyDescriptor(proto, 'href');
        var hrefGet = Function.prototype.call.bind(hrefProp.get);
        var hrefSet = Function.prototype.call.bind(hrefProp.set);
        Object.defineProperty(proto, 'href', { configurable: true, enumerable: true, get() { return hrefGet(this); }, set(v) { hrefSet(this, v); try { v = getRealLinkFromGoogleUrl(this); if (v) hrefSet(this, v); } catch (e) {} updateReferrerPolicy(this); }, });
        function replaceAMethod(n, f) { Object.defineProperty(proto, n, { configurable: true, enumerable: false, writable: true, value: f }); }
        var setAttribute = Function.prototype.call.bind(proto.setAttribute);
        replaceAMethod('setAttribute', function (name, value) { if (name === 'href' || name === 'HREF') this.href = value; else setAttribute(this, name, value); });
        var aDispatchEvent = Function.prototype.apply.bind(proto.dispatchEvent);
        replaceAMethod('dispatchEvent', function () { updateReferrerPolicy(this); return aDispatchEvent(this, arguments); });
        var aClick = Function.prototype.apply.bind(proto.click);
        replaceAMethod('click', function () { updateReferrerPolicy(this); return aClick(this, arguments); });
        var rpProp = Object.getOwnPropertyDescriptor(proto, 'referrerPolicy') || { get: function () { return ''; }, set: function () {} };
        var rpGet = Function.prototype.call.bind(rpProp.get); var rpSet = Function.prototype.call.bind(rpProp.set);
        var currentScript = document.currentScript;
        var rpsDesc = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'referrerPolicy');
        var getReferrerPolicy = rpsDesc && rpsDesc.get ? rpsDesc.get.bind(currentScript) : function () { return ''; };
        function updateReferrerPolicy(a) { try { if (rpGet(a) === 'no-referrer') return; var rp = getReferrerPolicy(); if (rp) rpSet(a, rp); } catch (e) {} }
        // Bridge for /goto links: re-run the hooked setter, which resolves them from window.W_jd.
        document.addEventListener('pyt_sync_fixup_goto_url', function (ev) { var t = ev.target; if (t && (t.tagName === 'A' || t.tagName === 'a')) t.href += ''; });
        currentScript.dataset.jsEnabled = 1;
    } + ')(' + getRealLinkFromGoogleUrl + ');');
    callImmediatelyAndOnPreferenceUpdate(function () { s.referrerPolicy = getReferrerPolicy(); });
    _appendToHead(s); s.remove();
    if (!s.dataset.jsEnabled) { cleanLinksWhenJsIsDisabled(); if (!needsCspNonce) { needsCspNonce = true; findScriptCspNonce(function () { if (scriptCspNonce) setupAggresiveUglyLinkPreventer(); }); } }
    else { blockAllTracking(); overwriteWindowOpen(); if (location.hostname === 'docs.google.com') cleanLinksWhenJsIsDisabled(); }
}

function blockAllTracking() {
    const s = document.createElement('script'); if (getScriptCspNonce()) s.setAttribute('nonce', scriptCspNonce);
    setScriptContent(s, '(' + function () {
        var isTrackingUrl = RegExp.prototype.test.bind(/^(?:(?:https?:\/\/[^\/]+)?\/)?(?:gen_204|log)(?:[?#]|$)/);
        var navProto = window.Navigator.prototype; var navProtoSendBeacon = navProto.sendBeacon;
        if (navProtoSendBeacon) { var sendBeacon = Function.prototype.apply.bind(navProtoSendBeacon); var cs = document.currentScript; var getId = Object.getOwnPropertyDescriptor(Element.prototype, 'id').get.bind(cs); navProto.sendBeacon = function (url) { try { if (isTrackingUrl(url) && getId() !== '_dtmg_do_not_touch_ping') return true; } catch (e) { if (isTrackingUrl(url)) return true; } return sendBeacon(this, arguments); }; }
        var originalFetch = window.fetch; if (originalFetch) { window.fetch = function (resource) { try { var url = (resource && typeof resource === 'object' && resource.url) ? resource.url : resource; if (typeof url === 'string' && isTrackingUrl(url)) return Promise.resolve(new Response('', { status: 204 })); } catch (e) {} return originalFetch.apply(this, arguments); }; }
        var blockedXHRs = new WeakSet(); var xhrProto = XMLHttpRequest.prototype; var originalOpen = xhrProto.open; var originalSend = xhrProto.send;
        xhrProto.open = function (method, url) { try { if (typeof url === 'string' && isTrackingUrl(url)) blockedXHRs.add(this); else blockedXHRs.delete(this); } catch (e) {} return originalOpen.apply(this, arguments); };
        xhrProto.send = function () { try { if (blockedXHRs.has(this)) { Object.defineProperty(this, 'readyState', { value: 4, configurable: true }); Object.defineProperty(this, 'status', { value: 204, configurable: true }); Object.defineProperty(this, 'responseText', { value: '', configurable: true }); if (typeof this.onreadystatechange === 'function') this.onreadystatechange(); return; } } catch (e) {} return originalSend.apply(this, arguments); };
    } + ')();');
    callImmediatelyAndOnPreferenceUpdate(function () { s.id = noping ? '' : '_dtmg_do_not_touch_ping'; });
    _appendToHead(s); s.remove();
}

function overwriteWindowOpen() {
    const s = document.createElement('script'); if (getScriptCspNonce()) s.setAttribute('nonce', scriptCspNonce);
    setScriptContent(s, '(' + function () {
        var open = window.open;
        window.open = function (url, windowName, windowFeatures) {
            var isBlankUrl = !url || url === "about:blank";
            try { if (!isBlankUrl) { var a = document.createElement('a'); a.href = url; url = a.href; if (a.referrerPolicy && a.origin !== location.origin && !/\.google\.([a-z]+)$/.test(a.hostname) && !/\.(zoom\.us|teams\.microsoft\.com|teams\.live\.com|webex\.com)$/.test(a.hostname) && !/\bopener|noreferrer/.test(windowFeatures)) { windowFeatures = (windowFeatures ? windowFeatures + ',' : '') + 'noreferrer'; } } } catch (e) {}
            var win = open(url, windowName, windowFeatures);
            try { if (isBlankUrl && win) { var doc = win.document; var docWrite = win.Function.prototype.call.bind(doc.write); doc.write = function (markup) { try { markup = fixupDocMarkup(markup); } catch (e) {} return docWrite(this, markup); }; } } catch (e) {}
            return win;
        };
        function fixupDocMarkup(html) { return (html || '' + '').replace(/<meta [^>]*http-equiv=(["']?)refresh\1[^>]*>/i, function (m) { var doc = new DOMParser().parseFromString(m, 'text/html'); var meta = doc.querySelector('meta[http-equiv=refresh]'); return meta && fixupMetaUrl(meta) || m; }); }
        function fixupMetaUrl(meta) { var parts = /^(\d*;\s*url=)(.+)$/i.exec(meta.content); if (!parts) return; var a = document.createElement('a'); a.href = parts[2]; meta.content = parts[1] + a.href; var html = meta.outerHTML; if (a.referrerPolicy) html = '<meta name="referrer" content="no-referrer">' + html; return html; }
    } + ')();');
    _appendToHead(s); s.remove();
}

function cleanSingleLink(a) { const href = a.href && getRealLinkFromGoogleUrl(a); if (href) a.href = href; if (noping) a.removeAttribute('ping'); const om = a.getAttribute('onmousedown'); if (om && /\ba?rwt\(/.test(om)) a.removeAttribute('onmousedown'); if (a.hasAttribute('data-ved')) a.removeAttribute('data-ved'); }

function cleanLinksWhenJsIsDisabled() {
    if (document.readyState == 'complete') { cleanAllLinks(); return; }
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('DOMContentLoaded', function () { document.removeEventListener('mouseover', handleMouseOver); cleanAllLinks(); setupDynamicLinkCleaner(); }, { once: true });
    function cleanAllLinks() { const as = document.querySelectorAll('a[href]'); for (let i = 0; i < as.length; ++i) cleanSingleLink(as[i]); }
    function handleMouseOver(e) { if (e.target.tagName === 'A') cleanSingleLink(e.target); }
}

function setupDynamicLinkCleaner() {
    if (typeof MutationObserver === 'undefined') return;
    if (!ENV.isGoogleSearch && location.hostname !== 'news.google.com') return;
    let debounceTimer;
    registerMutationCallback(function (mutations) {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function () {
            debounceTimer = null;
            for (let i = 0; i < mutations.length; i++) {
                const added = mutations[i].addedNodes;
                for (let j = 0; j < added.length; j++) {
                    const node = added[j];
                    if (node.nodeType !== Node.ELEMENT_NODE) continue;
                    if (node.tagName === 'A' && node.href) cleanSingleLink(node);
                    const links = node.querySelectorAll ? node.querySelectorAll('a[href]') : [];
                    for (let k = 0; k < links.length; k++) cleanSingleLink(links[k]);
                }
            }
        }, 100);
    });
}

function getScriptCspNonce() { const scripts = document.querySelectorAll('script[nonce]'); for (let i = 0; i < scripts.length && !scriptCspNonce; ++i) scriptCspNonce = scripts[i].nonce; return scriptCspNonce; }
function findScriptCspNonce(callback) { let timer; function checkDOM() { if (getScriptCspNonce() || document.readyState === 'complete') { document.removeEventListener('DOMContentLoaded', checkDOM, true); if (timer) clearTimeout(timer); callback(); return; } timer = setTimeout(checkDOM, 50); } document.addEventListener('DOMContentLoaded', checkDOM, true); checkDOM(); }
function newURL(href) { try { return new URL(href); } catch (e) { const a = document.createElement('a'); a.href = href; return a; } }

}); // END MODULE 1


// ============================================================
// MODULE 6: GOOGLE ENDLESS SCROLL
// ============================================================
// Paging works like Pagetual (hoothin): the page just loaded says where the next one is, through
// Google's own "Next" link (#pnnext). Read it BEFORE anything is filtered out of that page: it lives
// in #foot, which is removed. (4.1.0 looked for it afterwards, found nothing, concluded "last page",
// and so never loaded more than one extra page.) It ends when Google's pager has no Next link, a
// page comes back empty or repeated, or Google asks for a CAPTCHA.
if (ENV.isGoogleSearch && SUITE_SETTINGS.endlessGoogle) {
_safeRun('Module6:EndlessGoogle', function () {
    if (location.pathname !== '/search') return;
    const params = new URLSearchParams(location.search);
    if (!params.get('q')) return;
    // Only plain result lists can be stitched together. Images (udm=2, tbm=isch), AI Mode (udm=50),
    // Shopping, Maps, Flights... render results with their own scripts and break when appended.
    // Allow-list, so a new Google vertical stays untouched until someone checks it.
    const UDM_OK = [null, '14', '7', '12', '18', '36'];   // all, Web, Videos, News, Forums, Books
    const TBM_OK = [null, 'nws', 'vid', 'bks'];
    if (UDM_OK.indexOf(params.get('udm')) === -1 || TBM_OK.indexOf(params.get('tbm')) === -1) return;

    const loadWindowSize = 1.6;                      // start loading 1.6 screens before the bottom
    const MAX_CHAINED = 3;                           // pages loaded in a row while you don't scroll
    const filtersAll = ['#foot', '#bottomads'];
    // Each added page drops what page 1 already shows: its top block (ads, "Did you mean") and
    // its bottom block (related searches, pager). Page 1's bottom block stays at the very bottom.
    const filtersCol = filtersAll.concat(['#taw', '#tads', '#botstuff', '#extrares', '#imagebox_bigimages']);
    const perPage = Math.max(1, parseInt(params.get('num'), 10) || 10);
    let pageNo = Math.floor((parseInt(params.get('start'), 10) || 0) / perPage) + 1;   // last page shown

    const endlessCSS = document.createElement('style');
    endlessCSS.textContent = '.pyt-page-divider{position:relative;display:flex;flex-direction:row-reverse;align-items:center;margin:1.5em 0;color:#808080;font-size:13px}.pyt-page-divider::before{content:"";background-color:#dadce0;height:1px;width:100%;margin:0 1.5em}html[dark] .pyt-page-divider::before{background-color:#3c4043}html[dark] .pyt-page-divider{color:#9aa0a6}.pyt-endless-msg{position:fixed;bottom:12px;left:12px;padding:6px 14px;background:#1a73e8;color:#fff;font-size:12px;border-radius:6px;z-index:99999;display:none;font-family:Arial,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.15)}.pyt-endless-msg.shown{display:block}.pyt-page-divider a{color:inherit;text-decoration:none}.pyt-page-divider a:hover{text-decoration:underline}';

    let nextUrl = null, usePager = false, bottomBlock = null, prevScrollY = 0, chained = 0;
    let nextPageLoading = false, noMoreResults = false, msgEl = null, failures = 0, retryAfter = 0;
    const seenLinks = new Set();                     // result links shown so far

    function filterNode(node, filters) { for (let i = 0; i < filters.length; i++) { const child = node.querySelector(filters[i]); if (child && child.parentNode) child.parentNode.removeChild(child); } }

    function showMsg(text, isError, ms) {
        if (!msgEl) return;
        msgEl.textContent = text; msgEl.style.background = isError ? '#d93025' : '#1a73e8';
        msgEl.classList.add('shown');
        if (ms) setTimeout(function () { msgEl.classList.remove('shown'); }, ms);
    }
    function hideMsg() { if (msgEl) msgEl.classList.remove('shown'); }
    function stop(text) { noMoreResults = true; if (text) showMsg(text, false, 2500); }

    // XHR with responseType 'document': the browser parses the HTML itself, so no DOMParser or
    // innerHTML string sink is involved (Trusted Types safe), and scripts in it never run.
    function fetchDoc(url) {
        return new Promise(function (resolve, reject) {
            const xhr = new XMLHttpRequest();
            xhr.open('GET', url);
            xhr.responseType = 'document';
            xhr.onload = function () {
                if (/\/sorry\//.test(xhr.responseURL || '')) return reject(new Error('captcha'));
                if (xhr.status !== 200 || !xhr.response) return reject(new Error('HTTP ' + xhr.status));
                resolve(xhr.response);
            };
            xhr.onerror = function () { reject(new Error('network')); };
            xhr.send();
        });
    }

    // Google's "Next" link in a document, as an absolute URL (null on the last page).
    function nextLinkIn(root) {
        const a = root.querySelector('a#pnnext') || root.querySelector('#pnnext a');
        const href = a && a.getAttribute('href');
        if (!href) return null;
        try { return new URL(href, location.href).href; } catch (e) { return null; }
    }
    // Fallback when the markup has no pager at all: page n starts at result (n - 1) * perPage.
    function countedUrl(n) {
        const u = new URL(location.href);
        u.searchParams.set('start', String((n - 1) * perPage));
        return u.href;
    }

    // A page's result links: absolute ones, plus Google's /url?q= and /goto?url= wrappers.
    function resultLinks(root) {
        const out = [], as = root.querySelectorAll('a[href]');
        for (let i = 0; i < as.length; i++) {
            const h = as[i].getAttribute('href');
            if (/^https?:\/\//.test(h) || /^\/(url|goto)\?/.test(h)) out.push(h);
        }
        return out;
    }

    // The pager table (Previous 1 2 3 ... Next). Pagetual's "replaceElement" idea: the one at the
    // bottom is swapped for the newest page's, so its numbers and Next follow what you've loaded.
    function pagerIn(root) {
        const a = root.querySelector('a#pnnext, a#pnprev, #pnnext a, #pnprev a');
        return a ? a.closest('[role="navigation"] > [role="presentation"], table#nav') : null;
    }

    function unescapeJs(t) {
        return t.replace(/\\x([0-9a-fA-F]{2})|\\u([0-9a-fA-F]{4})/g, function (_, x, u) { return String.fromCharCode(parseInt(x || u, 16)); }).replace(/\\\//g, '/');
    }
    function isGoogleImageUrl(u) {
        try { const x = new URL(u); return x.protocol === 'https:' && /(^|\.)(gstatic|googleusercontent|ggpht|ytimg)\.com$/.test(x.hostname); }
        catch (e) { return false; }
    }

    // Thumbnails and favicons arrive empty: Google's inline scripts fill them in, either with a
    // data: image  (var s='data:image/jpeg;base64,...';var ii=['dimg_3'];_setImagesSrc(ii,s);)
    // or, further down, with a URL on its image servers  (google.ldi={"dimg_7":"https://...gstatic.com/..."}).
    // Scripts never run in a fetched document (Pagetual loads Google in a hidden iframe instead), so
    // read those values and set them: nothing is executed, and only Google's image hosts are used.
    // Done before the page joins this one, because its image ids repeat page 1's.
    function fillImages(doc, root) {
        function setSrc(id, src) { const img = root.querySelector('img#' + CSS.escape(id)); if (img) img.setAttribute('src', src); }
        const scripts = doc.getElementsByTagName('script');
        for (let i = 0; i < scripts.length; i++) {
            const t = scripts[i].textContent;
            let m;
            if (t.indexOf('_setImagesSrc') !== -1) {
                const re = /var s='(data:image\/[\w.+-]+;base64,[^']+)';\s*var ii=\[([^\]]*)\]/g;
                while ((m = re.exec(t))) {
                    const src = unescapeJs(m[1]);
                    if (!/^data:image\/[\w.+-]+;base64,[A-Za-z0-9+\/=]+$/.test(src)) continue;
                    const ids = m[2].match(/[\w-]+/g) || [];
                    for (let k = 0; k < ids.length; k++) setSrc(ids[k], src);
                }
            }
            const ldi = t.indexOf('google.ldi') !== -1 && /google\.ldi\s*=\s*\{([^}]*)\}/.exec(t);
            if (ldi) {
                const re2 = /["']([\w-]+)["']\s*:\s*["']([^"']+)["']/g;
                while ((m = re2.exec(ldi[1]))) {
                    const url = unescapeJs(m[2]);
                    if (isGoogleImageUrl(url)) setSrc(m[1], url);
                }
            }
        }
        // The usual lazy-image attribute (Pagetual copies these too)
        const lazy = root.querySelectorAll('img[data-src]');
        for (let j = 0; j < lazy.length; j++) {
            const ds = lazy[j].getAttribute('data-src');
            if (isGoogleImageUrl(ds) && !/^https?:/.test(lazy[j].getAttribute('src') || '')) lazy[j].setAttribute('src', ds);
        }
    }

    function makeDivider(n, url) {
        const d = document.createElement('div'); d.className = 'pyt-page-divider';
        const a = document.createElement('a'); a.href = url; a.textContent = 'Page ' + n;   // opens that page alone
        d.appendChild(a);
        return d;
    }

    function requestNextPage() {
        if (noMoreResults || nextPageLoading || !nextUrl) return;
        const url = nextUrl;
        nextPageLoading = true;
        showMsg('Loading page ' + (pageNo + 1) + '...', false, 0);
        fetchDoc(url).then(function (doc) {
            nextPageLoading = false; failures = 0; hideMsg();
            const following = nextLinkIn(doc);       // FIRST: #pnnext sits in the bottom block, removed below
            const content = doc.querySelector('#center_col') || doc.querySelector('#rcnt');
            const results = content && (content.querySelector('#rso') || content.querySelector('.g'));
            const links = results ? resultLinks(results) : [];
            // Nothing new: an empty page, or the same results again (Google repeats its last page
            // past the end). Stop rather than keep asking.
            if (!links.length || links.every(function (h) { return seenLinks.has(h); })) { stop('End of results'); return; }
            for (let i = 0; i < links.length; i++) seenLinks.add(links[i]);
            const pager = pagerIn(doc);
            if (pager) pager.remove();
            try { fillImages(doc, content); } catch (e) { console.warn('[PrivacySuite] Endless scroll: images not filled:', e); }
            filterNode(content, filtersCol);
            const container = document.querySelector('#center_col') || document.querySelector('#rcnt');
            if (!container) { stop(); return; }
            pageNo++;
            content.id = 'pyt_page_' + pageNo; content.style.marginLeft = '0';
            // After the last results and before page 1's bottom block (related searches...), which
            // so stays at the very bottom. Pagetual inserts the same way.
            const before = bottomBlock && bottomBlock.isConnected && container.contains(bottomBlock) ? bottomBlock : null;
            const parent = before ? before.parentNode : container;
            parent.insertBefore(makeDivider(pageNo, url), before);
            parent.insertBefore(document.adoptNode(content), before);
            const shownPager = pagerIn(document);
            if (pager && shownPager) shownPager.replaceWith(document.adoptNode(pager));
            nextUrl = usePager ? following : countedUrl(pageNo + 1);
            if (!nextUrl || nextUrl === url) { stop('End of results'); return; }
            // Like Pagetual: while the page is still too short to scroll, keep going without waiting
            // for a scroll event that may never come. A few pages in a row at most.
            if (++chained < MAX_CHAINED) setTimeout(maybeLoadMore, 0);
        }).catch(function (err) {
            nextPageLoading = false;
            if (err && err.message === 'captcha') { stop(); showMsg('Google asked for a CAPTCHA: endless scroll stopped', true, 6000); return; }
            console.warn('[PrivacySuite] Endless scroll failed:', err);
            // Back off, then give up: retrying on every scroll event could get you rate-limited.
            if (++failures >= 3) { stop(); showMsg('Could not load page ' + (pageNo + 1) + ': endless scroll stopped (reload to retry)', true, 5000); return; }
            retryAfter = Date.now() + 2000 * failures;
            showMsg('Could not load page ' + (pageNo + 1) + ': scroll to retry', true, 3000);
        });
    }

    function nearBottom() {
        const docH = Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0);
        return window.scrollY + window.innerHeight * loadWindowSize >= docH;
    }
    function maybeLoadMore() { if (!nextPageLoading && !noMoreResults && Date.now() >= retryAfter && nearBottom()) requestNextPage(); }
    function onScroll() {
        const y = window.scrollY, down = y > prevScrollY;
        prevScrollY = y;
        if (down) { chained = 0; maybeLoadMore(); }
    }

    function initEndless() {
        const own = nextLinkIn(document);
        // A pager on this page (Next, Previous or numbered links) means Google says where pages are;
        // without one at all, count pages ourselves.
        usePager = !!(own || document.querySelector('#pnprev, #foot a[href*="start="], [role="navigation"] a[href*="start="]'));
        nextUrl = usePager ? own : countedUrl(pageNo + 1);
        if (!nextUrl) return;                        // the only (or last) page: nothing to add
        bottomBlock = document.querySelector('#botstuff');
        const own1 = resultLinks(document.querySelector('#rso') || document.querySelector('#center_col') || document.body);
        for (let i = 0; i < own1.length; i++) seenLinks.add(own1[i]);
        prevScrollY = window.scrollY; window.addEventListener('scroll', onScroll, { passive: true }); filterNode(document, filtersAll);
        _appendToHead(endlessCSS);
        msgEl = document.createElement('div'); msgEl.className = 'pyt-endless-msg'; msgEl.textContent = 'Loading next page...';
        document.body.appendChild(msgEl);
        maybeLoadMore();                              // a short first page needs no scroll to continue
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initEndless, { once: true });
    else initEndless();
});
}


// ============================================================
// YOUTUBE MODULES: SHARED INFRASTRUCTURE
// ============================================================
if (YT_ON) {
_safeRun('YouTube:SharedInit', function () {

// ---------- Static CSS (never rebuilt) ----------
const ytStyleEl = document.createElement('style');
ytStyleEl.id = '__privacy_yt_suite_styles';
let ytCSS = '';

// Ad blocking
ytCSS += '#masthead-ad,ytd-rich-item-renderer.style-scope.ytd-rich-grid-row #content:has(.ytd-display-ad-renderer),.video-ads.ytp-ad-module,tp-yt-paper-dialog:has(yt-mealbar-promo-renderer),yt-mealbar-promo-renderer,ytmusic-mealbar-promo-renderer,ytmusic-statement-banner-renderer,ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ads"],#related #player-ads,#related ytd-ad-slot-renderer,ytd-ad-slot-renderer,ad-slot-renderer,ytm-companion-ad-renderer,#player-ads,#panels>ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ads"],.ytp-featured-product,ytd-merch-shelf-renderer,.ytp-suggested-action,ytd-in-feed-ad-layout-renderer,ytd-banner-promo-renderer,.ytp-ad-avatar-lockup-card,ytd-promoted-sparkles-web-renderer,ytd-statement-banner-renderer,.ytp-ad-action-interstitial,.ytp-ad-overlay-container,.ytp-ad-image-overlay,ytd-promoted-video-renderer,ytd-brand-video-singleton-renderer{display:none!important}';
// More from youtube-classic's selector list: Premium-family banner, "Promoted" shelves. (Not its
// [class*="ads-renderer"]: that substring also matches "uploads-renderer".) The Premium nag
// dialog is NOT hidden here: hiding a modal leaves its dark backdrop over the page. JS removes both.
ytCSS += 'ytd-rich-section-renderer:has([href^="/premium/family"]),div#dismissible[class*=shelf-renderer]:has(badge-shape.ytBadgeShapePromoted){display:none!important}';

// Watch-page scroll fix
ytCSS += 'ytd-page-manager,#page-manager.ytd-app{overflow-y:auto!important;overflow-x:hidden!important}ytd-app{overflow-y:auto!important}';
ytCSS += 'ytd-watch-flexy,ytd-watch-flexy #columns.ytd-watch-flexy,ytd-watch-flexy #primary.ytd-watch-flexy,ytd-watch-flexy #secondary.ytd-watch-flexy,ytd-watch-flexy #below.ytd-watch-flexy,ytd-watch-flexy #primary-inner.ytd-watch-flexy,ytd-watch-flexy #secondary-inner.ytd-watch-flexy{overflow:visible!important;max-height:none!important}';
ytCSS += 'ytd-watch-grid,ytd-watch-grid #primary.ytd-watch-grid,ytd-watch-grid #secondary.ytd-watch-grid,ytd-watch-grid #below.ytd-watch-grid{overflow:visible!important;max-height:none!important}';
ytCSS += 'ytd-watch-flexy[theater],ytd-watch-flexy[fullscreen]{overflow:visible!important}.ytp-fullscreen-grid{overflow:visible!important}';
ytCSS += 'html[watch-active] body,html body.watch-active{overflow-y:auto!important}ytd-watch-flexy:not([theater]):not([fullscreen]){min-height:0!important}';

// (3.x hid "tp-yt-paper-dialog:has(yt-confirm-dialog-renderer)" here to bury "Still watching?".
// That selector matches EVERY confirm dialog: Unsubscribe, Delete playlist, Clear history...
// "Still watching?" is now handled in Module 4.)

// Focus mode
ytCSS += 'html.pyt-focus-mode ytd-watch-flexy #secondary.ytd-watch-flexy,html.pyt-focus-mode ytd-watch-flexy #related,html.pyt-focus-mode ytd-watch-next-secondary-results-renderer,html.pyt-focus-mode ytd-compact-video-renderer,html.pyt-focus-mode ytd-compact-radio-renderer{display:none!important}';
ytCSS += 'html.pyt-focus-mode .ytp-ce-element{display:none!important}';
ytCSS += 'html.pyt-focus-mode ytd-watch-flexy #primary.ytd-watch-flexy{max-width:100%!important}';
ytCSS += 'html.pyt-focus-mode .ytp-endscreen-content{display:none!important}';

// Remaining time label
ytCSS += '.pyt-remaining-time{display:inline-block;margin-left:8px;color:#aaa;font-size:12px;font-family:"Roboto",Arial,sans-serif;vertical-align:middle}';

ytStyleEl.textContent = ytCSS;
_appendToHead(ytStyleEl);

// ---------- Toggleable styles (live, via the `media` attribute) ----------
function makeToggleStyle(id, css) {
    const el = document.createElement('style');
    el.id = id; el.textContent = css;
    _appendToHead(el);
    return el;
}

const hideShortsStyleEl = makeToggleStyle('pyt-hide-shorts-style',
    'ytm-pivot-bar-item-renderer:has(.pivot-shorts),ytd-mini-guide-entry-renderer[aria-label="Shorts"],a.yt-simple-endpoint.style-scope.ytd-guide-entry-renderer[title="Shorts"],ytd-reel-shelf-renderer.style-scope:is(.ytd-item-section-renderer,.ytd-structured-description-content-renderer),ytd-rich-shelf-renderer[is-shorts],ytm-rich-section-renderer:has(a[href^="/shorts"]),ytm-reel-shelf-renderer:has(a[href^="/shorts"]),grid-shelf-view-model.ytGridShelfViewModelHost:has(a[href^="/shorts"]),[is-short],[is-shorts-grid] ytd-continuation-item-renderer,ytd-video-renderer:has(a[href^="/shorts"]),ytd-reel-item-renderer:has(a[href^="/shorts"]),ytd-rich-item-renderer:has(a[href^="/shorts"]),ytd-grid-video-renderer:has(a[href^="/shorts"]),ytd-compact-video-renderer:has(a[href^="/shorts"]),ytd-search ytd-shelf-renderer:has(a[href^="/shorts"]),ytm-reel-item-renderer:has(a[href^="/shorts"]),ytm-video-with-context-renderer:has(a[href^="/shorts"]),ytm-compact-video-renderer:has(a[href^="/shorts"]),.ytGridShelfViewModelGridShelfItem:has(a[href^="/shorts"]),ytd-browse ytd-item-section-renderer:has(yt-img-shadow#avatar):has(div#title-text):has(ytd-video-renderer):has(a[href^="/shorts"]),' +
    // youtube-classic: home/search Shorts shelves, and the whole guide entry (not just its link, which left an empty row)
    'ytd-rich-section-renderer:has(a[href*="/shorts/"]),grid-shelf-view-model:has(a[href*="/shorts/"]),ytd-guide-entry-renderer:has(a[title="Shorts"]),ytd-mini-guide-entry-renderer:has(a[title="Shorts"]){display:none!important}');

const adBlurStyleEl = makeToggleStyle('pyt-ad-blur-style',
    '#movie_player.ad-showing video.html5-main-video{filter:blur(40px) opacity(0.3) grayscale(0.8)!important;transition:filter 0.3s ease!important}#movie_player.ad-showing .ytp-ad-text,#movie_player.ad-showing .ytp-ad-preview-container{filter:blur(3px) opacity(0.4)!important}');

const hoverStyleEl = makeToggleStyle('pyt-hover-block-style',
    'body:not([page-type="watch"]) ytd-moving-thumbnail-renderer,body:not([page-type="watch"]) .ytd-moving-thumbnail-renderer,ytd-thumbnail-overlay-loading-preview-renderer,.ytd-thumbnail-overlay-loading-preview-renderer,ytd-video-preview:not(#player-container ytd-video-preview),.ytd-video-preview:not(#player-container .ytd-video-preview),#video-preview-container:not(#player-container #video-preview-container),.video-preview-container:not(#player-container .video-preview-container),ytd-channel-video-player-renderer,#c4-player,ytd-player[context*="CHANNEL_TRAILER"]{display:none!important;visibility:hidden!important;height:0!important;width:0!important;overflow:hidden!important;pointer-events:none!important}ytd-thumbnail img,.ytd-thumbnail img{transition:none!important;opacity:1!important}');

// Search-results "sneaky recommendations" (idea: youtube-classic) + sponsored/merch units
const searchShelvesStyleEl = makeToggleStyle('pyt-search-shelves-style',
    'ytd-search ytd-shelf-renderer,ytd-search ytd-horizontal-card-list-renderer,ytd-search ytd-reel-shelf-renderer,ytd-search ytd-secondary-search-container-renderer,ytd-search ytd-search-pyv-renderer,ytd-search ytd-promoted-sparkles-text-search-renderer,ytd-search grid-shelf-view-model,ytm-search ytm-shelf-renderer,ytm-search ytm-reel-shelf-renderer{display:none!important}');

// YouTube's AI parts (idea: youtube-classic). Go by YouTube's names for them, not by the sparkle icon: YouTube redrew it
// (M480-80q0... -> M12 2c.39...), and rules for the old drawing went blind. #expandable-metadata also holds chapters:
// only [has-video-summary] marks a summary. Never hide by "div#header": the search page and side menu use that id.
const hideAIStyleEl = makeToggleStyle('pyt-hide-ai-style',
    // summaries: search results, under the video, in the description
    '#expandable-metadata:has(>ytd-expandable-metadata-renderer[has-video-summary]),ytd-expandable-metadata-renderer[has-video-summary],ytd-structured-description-content-renderer #video-summary,' +
    // "Ask": button (the icon is the fallback, on buttons only), section in the description, side panel
    '.you-chat-entrypoint-button,yt-button-view-model:has(>.you-chat-entrypoint-button),yt-button-view-model:has(path[d^="M480-80q0-83-31.5-156T363"]),yt-video-description-youchat-section-view-model,ytd-engagement-panel-section-list-renderer[target-id="PAyouchat"],' +
    // "Ask YouTube": button and suggestions in the search box, chip above the results
    'yt-searchbox [client-ve-type="307188"],.ytSearchboxComponentAiSuggestionsContainer,yt-chip-cloud-chip-renderer[chip-style="STYLE_AI_MODE_CHIP"]{display:none!important}');

// Comments: their own switch since 4.2.0 (focus mode used to hide them too).
const hideCommentsStyleEl = makeToggleStyle('pyt-hide-comments-style', 'ytd-comments#comments,ytd-watch-flexy #comments{display:none!important}');
// Reduce animations: ripples + transitions on common interactive UI (spinners/player untouched)
const reduceMotionStyleEl = makeToggleStyle('pyt-reduce-motion-style',
    'html{scroll-behavior:auto!important}tp-yt-paper-ripple,yt-touch-feedback-shape,.yt-spec-touch-feedback-shape,.yt-spec-touch-feedback-shape__fill,.yt-spec-touch-feedback-shape__stroke{display:none!important}ytd-thumbnail *,ytd-guide-entry-renderer *,ytd-mini-guide-entry-renderer *,yt-chip-cloud-chip-renderer,ytd-rich-item-renderer,ytd-video-renderer,ytd-compact-video-renderer,tp-yt-paper-item,ytd-menu-popup-renderer,tp-yt-iron-dropdown{transition:none!important;animation:none!important}');

const gridStyleEl = makeToggleStyle('pyt-grid-style', '');
function buildGridCSS(cols) {
    const B = 'ytd-browse[page-subtype="home"]', S = 'ytd-browse[page-subtype="subscriptions"]', C = 'ytd-browse[page-subtype="channels"]';
    let css = '';
    css += B + ' ytd-rich-grid-renderer,' + S + ' ytd-rich-grid-renderer,' + C + ' ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:' + cols + '!important;--ytd-rich-grid-posts-per-row:' + cols + '!important;--ytd-rich-grid-slim-items-per-row:' + cols + '!important;--ytd-rich-grid-game-cards-per-row:' + cols + '!important;--ytd-rich-grid-mini-items-per-row:' + cols + '!important}';
    css += B + ' ytd-rich-grid-row,' + B + ' #contents.ytd-rich-grid-row,' + S + ' ytd-rich-grid-row,' + S + ' #contents.ytd-rich-grid-row,' + C + ' ytd-rich-grid-row,' + C + ' #contents.ytd-rich-grid-row{display:contents!important}';
    css += B + ' ytd-rich-item-renderer,' + S + ' ytd-rich-item-renderer{margin-right:calc(var(--ytd-rich-grid-item-margin,8px)/2)!important;margin-left:calc(var(--ytd-rich-grid-item-margin,8px)/2)!important}';
    css += B + ' ytd-two-column-browse-results-renderer.grid:not(.grid-disabled),' + S + ' ytd-two-column-browse-results-renderer.grid:not(.grid-disabled){max-width:100%!important}';
    css += B + ' ytd-two-column-browse-results-renderer.grid-5-columns,' + B + ' ytd-two-column-browse-results-renderer.grid-6-columns,' + S + ' ytd-two-column-browse-results-renderer.grid-5-columns,' + S + ' ytd-two-column-browse-results-renderer.grid-6-columns{width:100%!important;max-width:100%!important}';
    css += B + ' ytd-rich-section-renderer,' + S + ' ytd-rich-section-renderer{display:none!important}';
    // Smaller screens cap the column count; they must never RAISE it (3.x turned a choice of 3 into 4).
    css += '@media(max-width:1200px){' + B + ' ytd-rich-grid-renderer,' + S + ' ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:' + Math.min(cols, 3) + '!important}}';
    css += '@media(min-width:1201px) and (max-width:1600px){' + B + ' ytd-rich-grid-renderer,' + S + ' ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:' + Math.min(cols, 4) + '!important}}';
    css += '@media(min-width:1601px){' + B + ' ytd-rich-grid-renderer,' + S + ' ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:' + cols + '!important}}';
    return css;
}

function applyStyleToggles() {
    hideShortsStyleEl.media = SUITE_SETTINGS.hideShorts ? 'all' : 'not all';
    adBlurStyleEl.media = SUITE_SETTINGS.adBlur ? 'all' : 'not all';
    hoverStyleEl.media = SUITE_SETTINGS.hoverPreviewBlock ? 'all' : 'not all';
    searchShelvesStyleEl.media = SUITE_SETTINGS.cleanSearchShelves ? 'all' : 'not all';
    hideAIStyleEl.media = SUITE_SETTINGS.hideAI ? 'all' : 'not all';
    reduceMotionStyleEl.media = SUITE_SETTINGS.reduceMotion ? 'all' : 'not all';
    hideCommentsStyleEl.media = SUITE_SETTINGS.hideComments ? 'all' : 'not all';
    const cols = SUITE_SETTINGS.gridColumns || 5;
    const css = buildGridCSS(cols);
    if (gridStyleEl.textContent !== css) gridStyleEl.textContent = css;
}
applyStyleToggles();


// ============================================================
// MODULE 3: SHORTS REDIRECT (gated by hideShorts)
// ============================================================
// Build the watch URL from parts. 3.x string-replaced '/shorts/' with '/watch?v=', so
// /shorts/ID?feature=share became /watch?v=ID?feature=share: YouTube read the id as
// "ID?feature=share" and showed "video unavailable". (Same fix as the repo's v4.0.0.)
function shortsUrlToWatch(href) {
    let u;
    try { u = new URL(href, location.href); } catch (e) { return null; }
    if (!/(^|\.)youtube\.com$/.test(u.hostname)) return null;     // someone else's /shorts/ path
    const m = /^\/shorts\/([\w-]+)/.exec(u.pathname);
    if (!m) return null;
    const w = new URL('/watch', u.origin);
    w.searchParams.set('v', m[1]);
    ['t', 'list'].forEach(function (k) { const v = u.searchParams.get(k); if (v) w.searchParams.set(k, v); });   // the only params a watch page uses
    return w.href;
}
function redirectShorts() {
    if (!SUITE_SETTINGS.hideShorts || IN_FRAME || !location.pathname.startsWith('/shorts/')) return;
    const target = shortsUrlToWatch(location.href);
    if (target) location.replace(target);
}
redirectShorts();
// Catch the click itself, before YouTube's router starts the Shorts player only to be redirected.
document.addEventListener('click', function (e) {
    if (!SUITE_SETTINGS.hideShorts || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const a = e.target && e.target.closest ? e.target.closest('a[href*="/shorts/"]') : null;
    const target = a ? shortsUrlToWatch(a.href) : null;
    if (!target) return;
    e.preventDefault(); e.stopImmediatePropagation();
    location.assign(target);
}, true);
let _lastHref = location.href;
function onYTNavigate() { if (_lastHref !== location.href) { _lastHref = location.href; redirectShorts(); } }
document.addEventListener('yt-page-data-fetched', onYTNavigate);
document.addEventListener('yt-navigate-finish', onYTNavigate);
window.addEventListener('popstate', onYTNavigate);


// ============================================================
// FEATURE: SEARCH-FOCUSED HOME PAGE
// ============================================================
function buildHomeSearch() {
    const wrap = document.createElement('div');
    wrap.id = 'pyt-home-search';
    const inner = document.createElement('div'); inner.className = 'pyt-home-search-inner';
    const title = document.createElement('div'); title.className = 'pyt-home-search-title'; title.textContent = 'What do you want to search?';
    const form = document.createElement('div'); form.className = 'pyt-home-search-form';
    const input = document.createElement('input');
    input.className = 'pyt-home-search-input'; input.type = 'text'; input.placeholder = 'Search YouTube'; input.autocomplete = 'off'; input.spellcheck = false;
    const btn = document.createElement('button'); btn.className = 'pyt-home-search-btn'; btn.type = 'button'; btn.textContent = 'Search';
    function go() {
        const q = input.value.trim();
        const gl = activeRegion();                   // here already: Module 7 would load the results twice
        if (q) location.href = '/results?search_query=' + encodeURIComponent(q) + (gl ? '&gl=' + gl : '');
    }
    input.addEventListener('keydown', function (e) {
        e.stopPropagation();                         // keep YouTube hotkeys from eating keystrokes
        if (e.key === 'Enter') { e.preventDefault(); go(); }
    });
    input.addEventListener('keyup', function (e) { e.stopPropagation(); });
    input.addEventListener('keypress', function (e) { e.stopPropagation(); });
    btn.addEventListener('click', go);
    form.appendChild(input); form.appendChild(btn);
    // The masthead and guide are hidden too, so without these the search box is the only way out.
    const links = document.createElement('div'); links.className = 'pyt-home-links';
    [['Subscriptions', '/feed/subscriptions'], ['History', '/feed/history'], ['Watch later', '/playlist?list=WL'],
        ['Playlists', '/feed/playlists'], ['You', '/feed/you']].forEach(function (l) {
        const a = document.createElement('a'); a.href = l[1]; a.textContent = l[0]; links.appendChild(a);
    });
    inner.appendChild(title); inner.appendChild(form); inner.appendChild(links);
    wrap.appendChild(inner);
    const hint = document.createElement('div'); hint.className = 'pyt-home-search-hint'; hint.textContent = 'Alt+S = settings';
    wrap.appendChild(hint);
    return wrap;
}

// www + m.youtube.com only. On music.youtube.com "/" is the music home, and the form sent
// searches to /results, which YouTube Music does not have.
const SEARCH_HOME_HERE = !IN_FRAME && (ENV.isYouTubeDesktop || ENV.isYouTubeMobile);
let _homePaused = false;
function applySearchHome() {
    const on = SEARCH_HOME_HERE && !!SUITE_SETTINGS.searchAsHome && location.pathname === '/';
    _setRootClass('pyt-search-home', on);                               // safe at document-start
    const existing = document.getElementById('pyt-home-search');
    if (!on) { _homePaused = false; if (existing) existing.remove(); return; }
    // The feed is hidden, not unloaded: a video still in the miniplayer would keep playing unseen.
    if (!_homePaused) {
        _homePaused = true;
        const v = document.querySelector('video.html5-main-video');
        if (v && !v.paused) { try { v.pause(); } catch (e) {} }
    }
    if (!document.body) return;                                         // retried by interval/observer
    if (existing && existing.isConnected) return;
    const el = buildHomeSearch();
    document.body.appendChild(el);                                      // independent of YouTube's DOM
    const inp = el.querySelector('input');
    if (inp) setTimeout(function () { try { inp.focus(); } catch (e) {} }, 50);
}
applySearchHome();


// ============================================================
// MODULE 4: AD SKIP + MUTE + SPEED-UP
// ============================================================
let _cachedPlayerEl = null, _lastAdState = false, _preAd = null, _contentRate = 0;

function _getPlayerEl() { return document.querySelector('#movie_player') || document.querySelector('.html5-video-player'); }
function _getMainVideo(p) { return (p && p.querySelector('video.html5-main-video')) || document.querySelector('video.html5-main-video'); }
// The player's own classes are the reliable "an ad is on screen" signal.
function _adPlaying(p) { return !!(p && p.classList && (p.classList.contains('ad-showing') || p.classList.contains('ad-interrupting'))); }
function _getMuteBtn() { const p = _getPlayerEl(); return p ? p.querySelector('.ytp-mute-button button') || p.querySelector('.ytp-mute-button') : null; }
function _isMutedViaButton() {
    // 1) Player API (language-independent)  2) <video>.muted  3) localized aria-label fallback
    const player = document.querySelector('#movie_player');
    if (player && typeof player.isMuted === 'function') return player.isMuted();
    const vid = document.querySelector('video.html5-main-video');
    if (vid) return vid.muted;
    const btn = _getMuteBtn();
    if (!btn) return null;
    const label = btn.getAttribute('aria-label') || btn.getAttribute('title') || '';
    return /unmute|einschalten|aufheben|activer le son|réactiver|attiva audio|activar sonido|ativar som|dempen opheffen|ljud på|включить звук|음소거 해제|ミュート解除|取消静音|sesi aç|sesi kapat/i.test(label);
}
function _clickMute() { if (_isMutedViaButton() === false) { const btn = _getMuteBtn(); if (btn) btn.click(); } }
function _clickUnmute() { if (_isMutedViaButton() === true) { const btn = _getMuteBtn(); if (btn) btn.click(); } }

const AD_SKIP_SELECTOR = '.ytp-ad-skip-button, .ytp-skip-ad-button, .ytp-ad-skip-button-modern, button.ytp-ad-skip-button-modern, .ytp-ad-skip-button-slot button, button[class*="ytp-ad-skip"], .ytp-ad-skip-button-text';

function _muteForAd(player, video) {
    if (ENV.isYouTubeMobile) return;
    // Player API first: muting only the <video> lets YouTube re-sync it back to "unmuted".
    try { if (player && typeof player.mute === 'function') player.mute(); else _clickMute(); } catch (e) {}
    if (video && !video.muted) video.muted = true;
}

function _restoreAfterAd(player, video) {
    const pre = _preAd; _preAd = null;
    if (!video) return;
    // Our 16x can outlive the ad. Use YouTube's own speed state (what its speed menu shows), else the
    // last content speed we saw, else the default. 3.x restored the speed it read DURING the ad, which
    // is YouTube's 1x for ads, so a 1.5x/2x viewer dropped to 1x after every ad.
    if (video.playbackRate === 16) {
        let r = 0;
        try { if (player && typeof player.getPlaybackRate === 'function') r = player.getPlaybackRate(); } catch (e) {}
        if (!(r > 0 && r < 16)) r = (_contentRate > 0 && _contentRate < 16) ? _contentRate : (SUITE_SETTINGS.defaultSpeed || 1);
        video.playbackRate = r;
    }
    if (!pre || ENV.isYouTubeMobile) return;
    if (pre.muted === false) {
        try { if (player && typeof player.unMute === 'function') player.unMute(); else _clickUnmute(); } catch (e) {}
        if (video.muted) video.muted = false;
    }
    if (video.volume === 0 && pre.volume > 0) video.volume = pre.volume;   // 3.x set volume 0 and never restored it
}

function skipVideoAd() {
    if (location.pathname.startsWith('/shorts/')) return;
    const player = _getPlayerEl();
    const video = _getMainVideo(player);

    if (!_adPlaying(player)) {
        if (_lastAdState) _restoreAfterAd(player, video);
        else if (video && video.playbackRate > 0 && video.playbackRate < 16) _contentRate = video.playbackRate;
        _lastAdState = false;
        // A survey / "ad ends in" countdown node can linger outside an ad. 3.x counted it as an ad
        // and seeked the REAL video to its end at 16x, muted. Here: press a visible skip button, nothing else.
        if (player) {
            const overlay = player.querySelector('.ytp-ad-timed-pie-countdown-container, .ytp-ad-survey-questions');
            if (_visible(overlay)) { const b = player.querySelector(AD_SKIP_SELECTOR); if (_visible(b)) { try { b.click(); } catch (e) {} } }
        }
        return;
    }

    if (!_lastAdState) {
        let muted = _isMutedViaButton();
        if (muted === null && video) muted = video.muted;
        _preAd = { muted: muted, volume: video ? video.volume : 1 };
    }
    _muteForAd(player, video);
    if (SUITE_SETTINGS.adSpeedUp && video) video.playbackRate = 16;

    const skipButton = (player || document).querySelector(AD_SKIP_SELECTOR);
    const dur = video ? video.duration : NaN;
    if (skipButton) {
        skipButton.click();
        if (video && isFinite(dur) && dur > 0 && video.currentTime > 0.5) video.currentTime = dur;
        if (!_lastAdState) {
            try {
                if (!_cachedPlayerEl) _cachedPlayerEl = document.querySelector('#ytd-player');
                const api = (ENV.isYouTubeMobile || ENV.isYouTubeMusic) ? document.querySelector('#movie_player') : (_cachedPlayerEl && _cachedPlayerEl.getPlayer ? _cachedPlayerEl.getPlayer() : null);
                if (api && !ENV.isYouTubeMusic) {
                    const vd = api.getVideoData(); const start = Math.floor(api.getCurrentTime());
                    if (_cachedPlayerEl && _cachedPlayerEl.loadVideoWithPlayerVars) _cachedPlayerEl.loadVideoWithPlayerVars({ videoId: vd.video_id, start: start });
                    else if (_cachedPlayerEl && _cachedPlayerEl.loadVideoByPlayerVars) _cachedPlayerEl.loadVideoByPlayerVars({ videoId: vd.video_id, start: start });
                }
            } catch (e) {}
        }
    } else if (video && isFinite(dur) && dur > 0) video.currentTime = dur;
    _lastAdState = true;
}

// React the moment the player flips into/out of an ad instead of waiting for the next poll.
let _adClassObserver = null, _adObservedPlayer = null;
function watchAdClass() {
    const p = _getPlayerEl();
    if (!p || p === _adObservedPlayer) return;
    if (_adClassObserver) _adClassObserver.disconnect();
    _adObservedPlayer = p;
    _adClassObserver = new MutationObserver(function () { if (_adPlaying(p) !== _lastAdState) { try { skipVideoAd(); } catch (e) {} } });
    _adClassObserver.observe(p, { attributes: true, attributeFilter: ['class'] });
}

// ---------- Anti-adblock / Premium nag dialogs ----------
// Remove that dialog and the dimming backdrop it opened, nothing else. 3.x removed the whole
// <ytd-popup-container> (it hosts every menu and dialog; none opened again until a reload) and
// deleted the backdrop of ANY modal (Share, Report...), restarting a video the user had paused.
const NAG_INSIDE = 'ytd-enforcement-message-view-model, .ytd-enforcement-message-view-model, a[href="/premium"]';
let _nagBackdropUntil = 0;
function _removeBackdrops() {
    const bds = document.querySelectorAll('tp-yt-iron-overlay-backdrop');
    for (let j = 0; j < bds.length; j++) { bds[j].removeAttribute('opened'); bds[j].remove(); }
}
function removeNagDialogs() {
    const dialogs = document.querySelectorAll('tp-yt-paper-dialog');
    let removed = false;
    for (let i = 0; i < dialogs.length; i++) {
        const d = dialogs[i];
        if (!d.querySelector(NAG_INSIDE)) continue;
        try { if (typeof d.close === 'function') d.close(); } catch (e) {}
        d.remove(); removed = true;
    }
    if (!removed) { if (Date.now() < _nagBackdropUntil) _removeBackdrops(); return false; }
    _removeBackdrops();
    _nagBackdropUntil = Date.now() + 2000;          // the backdrop can arrive just after its dialog
    if (location.pathname === '/watch') {           // the nag pauses playback
        const v = _getMainVideo(_getPlayerEl());
        if (v && v.paused) { try { const pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} }
    }
    return true;
}

// ---------- "Still watching?" (YouTube) / "Are you there?" (YouTube Music) ----------
// 3.x hid every <yt-confirm-dialog-renderer> and clicked its confirm button on every tick, so
// clicking "Unsubscribe" or "Delete playlist" confirmed itself, invisibly.
// 1) Prevention (youtube-classic): the prompt comes after a long stretch without input. A key-up
//    of an unbound key (keyCode 143) once a minute keeps YouTube's activity timer fresh.
// 2) Fallback (idea: YouTube NonStop): answer a prompt only if it opened while you were idle,
//    has no Cancel button, sits on a watch page and paused the video. A dialog you opened
//    yourself follows your click by milliseconds, and real questions always offer Cancel.
let _lastUserInput = Date.now(), _lastUserInputTarget = null;
['mousedown', 'pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (t) {
    document.addEventListener(t, function (e) {
        if (!e.isTrusted) return;
        _lastUserInput = Date.now(); _lastUserInputTarget = e.target;
    }, { capture: true, passive: true });
});
setInterval(function () {
    try { document.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, cancelable: true, keyCode: 143, which: 143 })); } catch (e) {}
}, 60000);

const STILL_WATCHING_IDLE_MS = 5000;
const _swState = new WeakMap();                     // renderer -> { idle, done } for its current opening
function _swJudge() { return { idle: Date.now() - _lastUserInput >= STILL_WATCHING_IDLE_MS, done: false }; }
const _SW_SEL = 'yt-confirm-dialog-renderer, ytmusic-you-there-renderer';
document.addEventListener('yt-popup-opened', function (e) {
    // YouTube fires this on the popup's renderer (lumynou5 relies on that); look inside in case it
    // ever comes from the dialog wrapper instead.
    const t = e.target;
    if (!t || t.nodeType !== 1) return;
    const r = t.matches(_SW_SEL) ? t : t.querySelector(_SW_SEL);
    if (r) _swState.set(r, _swJudge());
}, true);

function handleStillWatching() {
    if (location.pathname !== '/watch') return;
    const rs = document.querySelectorAll(_SW_SEL);
    for (let i = 0; i < rs.length; i++) {
        const r = rs[i];
        let st = _swState.get(r);
        if (!_visible(r)) { if (st) _swState.delete(r); continue; }   // closed: the next opening is judged afresh
        if (!st) { st = _swJudge(); _swState.set(r, st); }            // judged once, at first sight
        if (st.done || !st.idle) continue;
        if (_visible(r.querySelector('#cancel-button button, #cancel-button a, #cancel-button yt-button-shape'))) continue;
        const video = _getMainVideo(_getPlayerEl());
        if (!video || !video.paused) continue;
        const yes = r.querySelector('#confirm-button button, #confirm-button a, button');
        if (!yes) continue;
        st.done = true;
        try { yes.click(); } catch (e) {}
        try { const pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
    }
}

function removeReelAds() { const parent = document.querySelector('ytd-reel-video-renderer'); if (parent && parent.querySelector('.ytd-ad-slot-renderer')) parent.remove(); }

let _adCheckInterval = null, _adIdleTicks = 0;
function adCheckTick() {
    try { watchAdClass(); } catch (e) {}
    try { skipVideoAd(); } catch (e) {} try { removeNagDialogs(); } catch (e) {} try { handleStillWatching(); } catch (e) {}
    if (_lastAdState) _adIdleTicks = 0; else _adIdleTicks++;
    const nextInterval = _adIdleTicks < 20 ? 500 : (_adIdleTicks < 60 ? 1000 : 2000);   // adaptive polling
    clearTimeout(_adCheckInterval); _adCheckInterval = setTimeout(adCheckTick, nextInterval);
}
// After an SPA navigation the next video may start with an ad: poll fast again.
function kickAdCheck() { _adIdleTicks = 0; clearTimeout(_adCheckInterval); _adCheckInterval = setTimeout(adCheckTick, 250); }

const _DIALOG_SEL = 'tp-yt-paper-dialog, yt-confirm-dialog-renderer, ytd-enforcement-message-view-model, .ytd-enforcement-message-view-model, ytmusic-you-there-renderer';
function initUnifiedYTObserver() {
    let homeTimer = null;
    registerMutationCallback(function (mutations) {
        // (a) dialogs (nag, "Still watching?"): only look when a dialog-ish node arrived
        let dialogSeen = false;
        for (let i = 0; i < mutations.length && !dialogSeen; i++) {
            const added = mutations[i].addedNodes;
            for (let j = 0; j < added.length; j++) {
                const node = added[j];
                if (node.nodeType !== 1) continue;
                if ((node.tagName === 'TP-YT-IRON-OVERLAY-BACKDROP' && Date.now() < _nagBackdropUntil) ||
                    (node.matches && node.matches(_DIALOG_SEL)) || (node.querySelector && node.querySelector(_DIALOG_SEL))) { dialogSeen = true; break; }
            }
        }
        if (dialogSeen) { try { removeNagDialogs(); } catch (e) {} try { handleStillWatching(); } catch (e) {} }
        // (b) keep the search-home block alive if YouTube re-renders the page
        if (SEARCH_HOME_HERE && SUITE_SETTINGS.searchAsHome && location.pathname === '/') {
            if (homeTimer) clearTimeout(homeTimer);
            homeTimer = setTimeout(function () { homeTimer = null; applySearchHome(); }, 200);
        }
    });
}

// --- Scroll-lock fix ---
const SCROLL_CONTAINERS = ['ytd-page-manager', '#page-manager.ytd-app'];
const CONTENT_WRAPPERS = ['ytd-watch-flexy', 'ytd-watch-grid', 'ytd-watch-flexy #columns', 'ytd-watch-flexy #primary', 'ytd-watch-flexy #secondary', 'ytd-watch-flexy #below', 'ytd-watch-flexy #primary-inner', 'ytd-watch-flexy #secondary-inner', 'ytd-watch-grid #primary', 'ytd-watch-grid #secondary', 'ytd-watch-grid #below'];

function enforceScrollOnElement(el, isContainer) {
    if (!el || !el.style) return;
    if (isContainer) {
        const oy = el.style.getPropertyValue('overflow-y'), o = el.style.getPropertyValue('overflow');
        if (oy === 'hidden' || oy === 'clip') el.style.setProperty('overflow-y', 'auto', 'important');
        if (o === 'hidden' || o === 'clip') { el.style.setProperty('overflow-y', 'auto', 'important'); el.style.setProperty('overflow-x', 'hidden', 'important'); }
    } else {
        if (el.style.getPropertyValue('overflow') === 'hidden' || el.style.getPropertyValue('overflow') === 'clip') el.style.setProperty('overflow', 'visible', 'important');
        if (el.style.getPropertyValue('overflow-y') === 'hidden' || el.style.getPropertyValue('overflow-y') === 'clip') el.style.setProperty('overflow-y', 'visible', 'important');
        const mh = el.style.getPropertyValue('max-height'); if (mh && mh !== 'none' && mh !== '') el.style.setProperty('max-height', 'none', 'important');
    }
}

function fixWatchPageScroll() {
    if (location.pathname !== '/watch') return;
    let i, el;
    for (i = 0; i < SCROLL_CONTAINERS.length; i++) { el = document.querySelector(SCROLL_CONTAINERS[i]); enforceScrollOnElement(el, true); }
    for (i = 0; i < CONTENT_WRAPPERS.length; i++) { el = document.querySelector(CONTENT_WRAPPERS[i]); enforceScrollOnElement(el, false); }
}

let _scrollObserver = null;
const _observedElements = new WeakSet();
function observeScrollElements() {
    if (!document.body) return;
    if (!_scrollObserver) {
        _scrollObserver = new MutationObserver(function (mutations) {
            for (let i = 0; i < mutations.length; i++) {
                if (mutations[i].attributeName !== 'style') continue;
                const el = mutations[i].target;
                const isC = (el.tagName && el.tagName.toLowerCase() === 'ytd-page-manager') || (el.id === 'page-manager' && el.classList.contains('ytd-app'));
                enforceScrollOnElement(el, isC);
            }
        });
    }
    const allSel = SCROLL_CONTAINERS.concat(CONTENT_WRAPPERS);
    for (let i = 0; i < allSel.length; i++) {
        const el = document.querySelector(allSel[i]);
        if (el && !_observedElements.has(el)) { _scrollObserver.observe(el, { attributes: true, attributeFilter: ['style'] }); _observedElements.add(el); }
    }
}


// ============================================================
// AUTOPLAY-NEXT OFF + PREVIEW / TRAILER PAUSE   (idea: lumynou5, "YouTube Disable Autoplaying")
// Hover previews are hidden by CSS, and a video that still starts inside one is paused. lumynou5
// removes #video-preview outright; pausing also survives YouTube re-creating the element.
// Channel trailers and the "Join" membership-offer video autoplay with sound: paused as well,
// unless you started them yourself: a click or key on THAT player in the last 1.5 s. (Any input
// would not do: the click that opened the channel or the Join dialog comes just before autoplay.)
// ============================================================
function disableAutoplayNext() {
    if (!SUITE_SETTINGS.disableAutoplay || location.pathname !== '/watch') return;
    const on = document.querySelectorAll('.ytp-autonav-toggle-button[aria-checked="true"], .ytm-autonav-toggle-button-container[aria-pressed="true"]');
    for (let i = 0; i < on.length; i++) { if (on[i].offsetParent) { try { on[i].click(); } catch (e) {} } }
}

document.addEventListener('play', function (e) {
    const v = e.target;
    if (!v || v.tagName !== 'VIDEO' || !v.closest) return;
    if (SUITE_SETTINGS.hoverPreviewBlock && v.closest('ytd-video-preview, ytd-moving-thumbnail-renderer, #video-preview')) {
        try { v.pause(); } catch (err) {}
        return;
    }
    if (!SUITE_SETTINGS.disableAutoplay && !SUITE_SETTINGS.hoverPreviewBlock) return;
    const box = v.closest('ytd-channel-video-player-renderer, #c4-player, ytd-player[context*="CHANNEL_TRAILER"], ytd-sponsorships-offer-renderer');
    if (!box) return;
    const t = _lastUserInputTarget;
    const startedByYou = Date.now() - _lastUserInput < 1500 && t && t.nodeType === 1 && box.contains(t);
    if (!startedByYou) { try { v.pause(); } catch (err) {} }
}, true);


// ============================================================
// MODULE 8: PRODUCTIVITY (speed / theater / fullscreen)
// ============================================================
// None of these apply to YouTube Music: songs at 1.5x, or a music page thrown into fullscreen,
// are never what you want.
let _speedApplied = false;
function applyDefaultSpeed() {
    if (_speedApplied || location.pathname !== '/watch' || ENV.isYouTubeMusic) return;
    const ts = SUITE_SETTINGS.defaultSpeed || 1.0;
    if (ts === 1.0) return;
    const player = _getPlayerEl();
    if (_adPlaying(player)) return;
    const vid = _getMainVideo(player); if (!vid || vid.readyState < 1) return;
    // Through the player API first, so YouTube's own speed menu shows (and keeps) the value.
    try { if (player && typeof player.setPlaybackRate === 'function') player.setPlaybackRate(ts); } catch (e) {}
    if (vid.playbackRate !== ts) vid.playbackRate = ts;
    _speedApplied = true;
}

function applyAutoTheater() {
    if (!SUITE_SETTINGS.autoTheater || location.pathname !== '/watch' || ENV.isYouTubeMusic) return;
    const wf = document.querySelector('ytd-watch-flexy');
    if (wf && !wf.hasAttribute('theater') && !wf.hasAttribute('fullscreen')) { const btn = document.querySelector('.ytp-size-button'); if (btn) btn.click(); }
}

// Auto-fullscreen fallback chain: synthetic 'f' key -> button click -> Fullscreen API
let _fullscreenApplied = false, _fullscreenRetryTimer = null, _fullscreenRetryCount = 0;
const _FULLSCREEN_MAX_RETRIES = 8;

function _isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }

function applyAutoFullscreen() {
    if (!SUITE_SETTINGS.autoFullscreen || location.pathname !== '/watch' || ENV.isYouTubeMusic || IN_FRAME) return;
    if (_fullscreenApplied) return;
    if (_adPlaying(_getPlayerEl())) return;
    if (_isFs()) { _fullscreenApplied = true; return; }

    const player = document.querySelector('#movie_player');
    if (!player) { _scheduleFullscreenRetry(); return; }
    const vid = player.querySelector('video.html5-main-video');
    if (!vid || vid.readyState < 1) { _scheduleFullscreenRetry(); return; }

    try {
        player.dispatchEvent(new KeyboardEvent('keydown', { key: 'f', code: 'KeyF', keyCode: 70, which: 70, bubbles: true, cancelable: true }));
    } catch (e) {}

    setTimeout(function () {
        if (_isFs()) { _fullscreenApplied = true; return; }
        const fsBtn = player.querySelector('.ytp-fullscreen-button');
        if (fsBtn) { try { fsBtn.click(); } catch (e) {} }

        setTimeout(function () {
            if (_isFs()) { _fullscreenApplied = true; return; }
            try {
                if (player.requestFullscreen) player.requestFullscreen().catch(function () {});
                else if (player.webkitRequestFullscreen) player.webkitRequestFullscreen();
            } catch (e) {}
            setTimeout(function () {
                if (_isFs()) _fullscreenApplied = true;
                else if (_fullscreenRetryCount < _FULLSCREEN_MAX_RETRIES) _scheduleFullscreenRetry();
            }, 200);
        }, 200);
    }, 200);
}

function _scheduleFullscreenRetry() {
    if (_fullscreenRetryTimer || _fullscreenRetryCount >= _FULLSCREEN_MAX_RETRIES) return;
    _fullscreenRetryCount++;
    _fullscreenRetryTimer = setTimeout(function () { _fullscreenRetryTimer = null; applyAutoFullscreen(); }, 800);
}


// ============================================================
// MODULE 9: REMAINING TIME (event-driven, playback-rate aware)
// ============================================================
let _remainingTimeEl = null, _remainingTimeInterval = null, _remainingVid = null;

function initRemainingTime() {
    if (!SUITE_SETTINGS.remainingTime) return;
    const tc = document.querySelector('.ytp-time-display');
    if (!tc || _remainingTimeEl) return;
    _remainingTimeEl = document.createElement('span');
    _remainingTimeEl.className = 'pyt-remaining-time';
    tc.appendChild(_remainingTimeEl);

    _remainingVid = document.querySelector('video.html5-main-video');
    if (_remainingVid) {
        _remainingVid.addEventListener('timeupdate', updateRemainingTime);
        _remainingVid.addEventListener('ratechange', updateRemainingTime);
    }
    _remainingTimeInterval = setInterval(updateRemainingTime, 1000);   // fallback if <video> gets replaced
    updateRemainingTime();
}

function updateRemainingTime() {
    if (!_remainingTimeEl) return;
    const vid = document.querySelector('video.html5-main-video');
    if (!vid || !vid.duration || isNaN(vid.duration) || !isFinite(vid.duration)) { _remainingTimeEl.textContent = ''; return; }
    const td = document.querySelector('.ytp-time-display');
    if ((td && td.classList.contains('ytp-live')) || document.querySelector('.ad-showing')) { _remainingTimeEl.textContent = ''; return; }
    const remaining = (vid.duration - vid.currentTime) / (vid.playbackRate || 1);
    const h = Math.floor(remaining / 3600), m = Math.floor((remaining % 3600) / 60), s = Math.floor(remaining % 60);
    _remainingTimeEl.textContent = '(-' + (h > 0 ? h + ':' : '') + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s + ')';
}

function destroyRemainingTime() {
    if (_remainingVid) {
        _remainingVid.removeEventListener('timeupdate', updateRemainingTime);
        _remainingVid.removeEventListener('ratechange', updateRemainingTime);
        _remainingVid = null;
    }
    if (_remainingTimeEl && _remainingTimeEl.parentNode) _remainingTimeEl.parentNode.removeChild(_remainingTimeEl);
    _remainingTimeEl = null;
    if (_remainingTimeInterval) { clearInterval(_remainingTimeInterval); _remainingTimeInterval = null; }
}


// ============================================================
// MODULE 10: FOCUS MODE
// ============================================================
function applyFocusMode() {
    _setRootClass('pyt-focus-mode', !!SUITE_SETTINGS.focusMode);
}

// --- YouTube-only shortcuts (Alt+F focus, Alt+1..4 speed) ---
const SPEED_MAP = { '1': 1, '2': 1.5, '3': 2, '4': 3 };
function handleYTKeys(e) {
    const t = e.target || {};
    if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable) return;
    if (!e.altKey || e.ctrlKey || e.metaKey) return;

    if (_keyIs(e, 'f')) {
        e.preventDefault();
        SUITE_SETTINGS.focusMode = !SUITE_SETTINGS.focusMode;
        _saveSettings(SUITE_SETTINGS);
        applyFocusMode();
        return;
    }
    if (location.pathname !== '/watch') return;
    for (const k in SPEED_MAP) {
        if (!_keyIs(e, k)) continue;
        e.preventDefault();
        const player = _getPlayerEl();
        const vid = _getMainVideo(player);
        if (vid) {
            try { if (player && typeof player.setPlaybackRate === 'function') player.setPlaybackRate(SPEED_MAP[k]); } catch (err) {}
            vid.playbackRate = SPEED_MAP[k]; SUITE_SETTINGS.defaultSpeed = SPEED_MAP[k]; _saveSettings(SUITE_SETTINGS);
        }
        return;
    }
}


// ============================================================
// LIVE SETTINGS RE-APPLY (fired by the settings panel)
// ============================================================
document.addEventListener('pyt-settings-changed', function () {
    applyStyleToggles();
    applyFocusMode();
    applySearchHome();
    redirectShorts();
    disableAutoplayNext();
    _speedApplied = false;
    if (SUITE_SETTINGS.remainingTime) initRemainingTime(); else destroyRemainingTime();
});


// ============================================================
// STARTUP
// ============================================================
function startAllYTSystems() {
    adCheckTick();
    initUnifiedYTObserver();
    setInterval(function () { _idle(removeReelAds); }, 3000);
    if (SEARCH_HOME_HERE) setInterval(applySearchHome, 1000);   // keeps class/overlay in sync with the URL

    fixWatchPageScroll(); observeScrollElements(); applyFocusMode(); applySearchHome();

    function onNavigate() {
        fixWatchPageScroll();
        kickAdCheck();
        _speedApplied = false; _fullscreenApplied = false; _fullscreenRetryCount = 0;
        if (_fullscreenRetryTimer) { clearTimeout(_fullscreenRetryTimer); _fullscreenRetryTimer = null; }
        destroyRemainingTime();
        requestAnimationFrame(function () {
            fixWatchPageScroll(); observeScrollElements(); applyDefaultSpeed();
            applyAutoTheater(); applyAutoFullscreen(); applyFocusMode(); applySearchHome(); disableAutoplayNext();
            setTimeout(initRemainingTime, 1500);
        });
    }
    document.addEventListener('yt-navigate-finish', onNavigate);
    document.addEventListener('yt-page-data-updated', onNavigate);

    setInterval(function () {
        if (location.pathname === '/watch') { fixWatchPageScroll(); observeScrollElements(); applyDefaultSpeed(); disableAutoplayNext(); }
    }, 5000);

    document.addEventListener('keydown', handleYTKeys);

    setTimeout(function () { applyDefaultSpeed(); applyAutoTheater(); applyAutoFullscreen(); initRemainingTime(); applySearchHome(); }, 2000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startAllYTSystems, { once: true });
else startAllYTSystems();

}); // END YouTube Shared Init
} // end if YT_ON


// ============================================================
// MODULE 2: YOUTUBE OLD STYLE UI (Non-Rounded Design v6.1.2)
// ============================================================
// Opt-in since 4.2.0 ("Old YouTube Layout"). Its experiment flags switch YouTube to code paths it
// is retiring; on current YouTube that can leave comments or the recommendations column empty.
// (Until 4.1.0 fixed a corrupted hostname literal, this module never ran at all.)
if (ENV.isYouTubeDesktop && !IN_FRAME && YT_ON && SUITE_SETTINGS.oldYouTubeUI) {
_safeRun('Module2:YouTubeOldStyle', function () {

const ATTRS = ["darker-dark-theme", "darker-dark-theme-deprecate", "refresh"];
const CONFIGS = { BUTTON_REWORK: true };
const EXPFLAGS = {
    enable_channel_page_header_profile_section: false, enable_header_channel_handler_ui: false,
    kevlar_unavailable_video_error_ui_client: false, kevlar_refresh_on_theme_change: false,
    kevlar_modern_sd_v2: false, kevlar_watch_cinematics: false, kevlar_watch_comments_panel_button: false,
    kevlar_watch_grid: false, kevlar_watch_grid_hide_chips: false,
    kevlar_watch_metadata_refresh_no_old_secondary_data: false, kevlar_watch_modern_panels: false,
    kevlar_watch_panel_height_matches_player: false, smartimation_background: false,
    web_amsterdam_playlists: false, web_animated_actions: false, web_animated_like: false,
    web_animated_like_lazy_load: false, web_button_rework: true, web_button_rework_with_live: true,
    web_darker_dark_theme: false, web_enable_youtab: false, web_guide_ui_refresh: false,
    web_modern_ads: false, web_modern_buttons: true, web_modern_chips: false,
    web_modern_collections_v2: false, web_modern_dialogs: false, web_modern_playlists: false,
    web_modern_subscribe: true, web_modern_tabs: false, web_modern_typography: false,
    web_rounded_containers: false, web_rounded_thumbnails: false, web_searchbar_style: "default",
    web_segmented_like_dislike_button: false, web_sheets_ui_refresh: false, web_snackbar_ui_refresh: false,
    web_watch_rounded_player_large: false,
    web_player_enable_featured_product_banner_exclusives_on_desktop: false,
    fill_view_models_on_web_vod: true, kevlar_watch_flexy_metadata_height: "136",
    kevlar_watch_max_player_width: "1280", live_chat_over_engagement_panels: false,
    live_chat_scaled_height: false, live_chat_smaller_min_height: false,
    main_app_controller_extraction_batch_18: false, main_app_controller_extraction_batch_19: false,
    no_iframe_for_web_stickiness: false, optimal_reading_width_comments_ep: false,
    remove_masthead_channel_banner_on_refresh: false, small_avatars_for_comments: false,
    small_avatars_for_comments_ep: false, web_watch_compact_comments: false,
    web_watch_compact_comments_header: false, web_watch_log_theater_mode: false,
    web_watch_theater_chat: false, web_watch_theater_fixed_chat: false,
    wn_grid_max_item_width: 0, wn_grid_min_item_width: 0
};
const PLYRFLAGS = { web_rounded_containers: "false", web_rounded_thumbnails: "false" };

class YTP {
    static observer = new MutationObserver(this.onNewScript);
    static _config = {};
    static isObject(item) { return (item && typeof item === "object" && !Array.isArray(item)); }
    static mergeDeep(target, ...sources) {
        if (!sources.length) return target;
        const source = sources.shift();
        if (this.isObject(target) && this.isObject(source)) {
            for (const key in source) {
                if (this.isObject(source[key])) { if (!target[key]) Object.assign(target, { [key]: {} }); this.mergeDeep(target[key], source[key]); }
                else Object.assign(target, { [key]: source[key] });
            }
        }
        return this.mergeDeep(target, ...sources);
    }
    // Once per mutation batch: 3.x re-merged the whole config once per ADDED NODE, i.e.
    // thousands of deep merges while YouTube builds its page.
    static onNewScript(mutations) { for (const mut of mutations) { if (mut.addedNodes.length) { YTP.bruteforce(); return; } } }
    static start() { this.observer.observe(document, { childList: true, subtree: true }); }
    static stop() { this.observer.disconnect(); }
    static _plyrDone = false;
    static bruteforce() {
        if (!window.yt || !window.yt.config_) return;
        // Player flags can only be computed once yt.config_ exists. 3.x tried once at
        // document-start, when it never does, so they were never applied.
        if (!this._plyrDone && window.yt.config_.WEB_PLAYER_CONTEXT_CONFIGS) {
            this._plyrDone = true;
            try { this.setPlyrFlags(PLYRFLAGS); } catch (e) {}
        }
        this.mergeDeep(window.yt.config_, this._config);
    }
    static setCfgMulti(configs) { this.mergeDeep(this._config, configs); }
    static setExpMulti(exps) { if (!("EXPERIMENT_FLAGS" in this._config)) this._config.EXPERIMENT_FLAGS = {}; this.mergeDeep(this._config.EXPERIMENT_FLAGS, exps); }
    static decodePlyrFlags(flags) { const obj = {}, d = flags.split("&"); for (let i = 0; i < d.length; i++) { const f = d[i].split("="); obj[f[0]] = f[1]; } return obj; }
    static encodePlyrFlags(flags) { const k = Object.keys(flags); let r = ""; for (let i = 0; i < k.length; i++) { if (i > 0) r += "&"; r += k[i] + "=" + flags[k[i]]; } return r; }
    static setPlyrFlags(flags) {
        if (!window.yt || !window.yt.config_ || !window.yt.config_.WEB_PLAYER_CONTEXT_CONFIGS) return;
        const cc = window.yt.config_.WEB_PLAYER_CONTEXT_CONFIGS;
        if (!("WEB_PLAYER_CONTEXT_CONFIGS" in this._config)) this._config.WEB_PLAYER_CONTEXT_CONFIGS = {};
        for (const cfg in cc) {
            if (!cc[cfg] || typeof cc[cfg].serializedExperimentFlags !== 'string') continue;
            const df = this.decodePlyrFlags(cc[cfg].serializedExperimentFlags);
            this.mergeDeep(df, flags);
            this._config.WEB_PLAYER_CONTEXT_CONFIGS[cfg] = { serializedExperimentFlags: this.encodePlyrFlags(df) };
        }
    }
}

window.addEventListener("yt-page-data-updated", function tmp() {
    YTP.stop();
    for (let i = 0; i < ATTRS.length; i++) document.documentElement.removeAttribute(ATTRS[i]);
    window.removeEventListener("yt-page-data-updated", tmp);
});
YTP.start(); YTP.setCfgMulti(CONFIGS); YTP.setExpMulti(EXPFLAGS);   // player flags: see bruteforce()

// Own <style> so it is independent of the suite's other style elements
const oldStyleEl = document.createElement('style');
oldStyleEl.id = '__pyt_old_style_ui';
oldStyleEl.textContent = 'html[dark]{--yt-spec-general-background-a:#181818!important;--yt-spec-general-background-b:#0f0f0f!important;--yt-spec-brand-background-primary:rgba(33,33,33,0.98)!important;--yt-spec-brand-background-solid:#272727!important;--yt-spec-10-percent-layer:rgba(255,255,255,0.1)!important}html:not([dark]){--yt-spec-general-background-a:#f9f9f9!important;--yt-spec-general-background-b:#f1f1f1!important;--yt-spec-brand-background-primary:rgba(255,255,255,0.98)!important;--yt-spec-brand-background-solid:#fff!important;--yt-spec-10-percent-layer:rgba(0,0,0,0.1)!important}ytd-masthead{background:var(--yt-spec-brand-background-solid)!important}ytd-app{background:var(--yt-spec-general-background-a)!important}#background.ytd-masthead,ytd-mini-guide-renderer,ytd-mini-guide-entry-renderer,#endpoint.yt-simple-endpoint.ytd-guide-entry-renderer.style-scope{background-color:var(--yt-spec-brand-background-solid)!important}#cinematics.ytd-watch-flexy{display:none!important}.style-scope.ytd-rich-item-renderer,ytd-thumbnail-overlay-toggle-button-renderer.style-scope.ytd-thumbnail{border-radius:2px!important}ytd-thumbnail[size="large"] a.ytd-thumbnail,ytd-thumbnail[size="large"]::before,ytd-thumbnail[size="medium"] a.ytd-thumbnail,ytd-thumbnail[size="medium"]::before{border-radius:0!important}#container.ytd-searchbox,.ytSearchboxComponentInputBox{border-radius:2px 0 0 2px!important}#search-icon-legacy.ytd-searchbox,.ytSearchboxComponentSearchButton{border-radius:0 2px 2px 0!important}yt-chip-cloud-chip-renderer{height:32px!important;border-radius:16px!important}ytd-menu-popup-renderer,.ytSheetViewModelContextual{border-radius:2px!important}#tooltip.tp-yt-paper-tooltip,.ytp-settings-menu{border-radius:2px!important}.ytp-videowall-still-image,ytd-multi-page-menu-renderer,#ytd-player.ytd-watch-flexy{border-radius:0!important}ytd-live-chat-frame[rounded-container],iframe.style-scope.ytd-live-chat-frame{border-radius:0!important}ytd-engagement-panel-section-list-renderer{border-radius:0!important}ytd-playlist-panel-renderer[modern-panels]:not([within-miniplayer]) #container.ytd-playlist-panel-renderer{border-radius:0!important}.yt-spec-button-shape-next--size-m{border-radius:2px!important;text-transform:uppercase!important}.yt-spec-button-shape-next--mono.yt-spec-button-shape-next--filled{border-radius:2px!important;text-transform:uppercase!important}#subscribe-button ytd-subscribe-button-renderer button{background:#ff0000!important;border-radius:2px!important;text-transform:uppercase!important}yt-interaction.ytd-guide-entry-renderer,ytd-guide-entry-renderer,ytd-mini-guide-entry-renderer{border-radius:0!important}ytd-guide-entry-renderer[guide-refresh]{width:100%!important}.ytp-progress-bar .ytp-scrubber-button{opacity:0!important}.ytp-progress-bar:hover .ytp-scrubber-button{opacity:1!important}.ytp-cairo-refresh-signature-moments .ytp-play-progress,.ytp-play-progress,.html5-play-progress,.YtProgressBarLineProgressBarPlayedRefresh{background:#ff0000!important}.ytp-fine-scrubbing-container{display:none!important}#background.ytd-masthead{opacity:1!important}';
_appendToHead(oldStyleEl);

// (3.x also overwrote the 2nd guide entry with "Explore" -> FEtrending. YouTube retired the
// Trending page in 2025, and the 2nd entry is not always Shorts: for some accounts it replaced
// Subscriptions. Removed, together with its waitForElm(), which failed at document-start when
// there was no root to observe.)

const abtnconfig = { unsegmentLikeButton: false, noFlexibleItems: true };
function updateBtns() {
    try {
        const wf = document.querySelector("ytd-watch-flexy"); if (!wf || !wf.data) return;
        const results = wf.data.contents.twoColumnWatchNextResults.results.results.contents;
        for (let i = 0; i < results.length; i++) {
            if (results[i].videoPrimaryInfoRenderer) {
                const actions = results[i].videoPrimaryInfoRenderer.videoActions.menuRenderer;
                if (abtnconfig.noFlexibleItems && actions.flexibleItems) {
                    for (let j = 0; j < actions.flexibleItems.length; j++) actions.topLevelButtons.push(actions.flexibleItems[j].menuFlexibleItemRenderer.topLevelButton);
                    delete actions.flexibleItems;
                }
            }
        }
        const temp = wf.data; wf.data = {}; wf.data = temp;
    } catch (e) {}
}
document.addEventListener("yt-page-data-updated", function (e) { if (e.detail && e.detail.pageType == "watch") _idle(updateBtns); });

}); // END Module 2
} // end if old YouTube layout


// ============================================================
// MODULE 14: SPONSORBLOCK SKIPPER   (replaces the removed Age Bypass)
// Idea + API usage: "Simple Sponsor Skipper" by mthsk. Privacy: only the first 4 hex chars of
// SHA-256(videoID) are sent; the full ID is matched locally against the returned candidates.
// Runs in page context via fetch(); if YouTube's CSP/CORS blocks it, it fails silently (console warning once).
// ============================================================
if (YT_ON && !ENV.isYouTubeMusic) {
_safeRun('Module14:SponsorBlock', function () {

const SB_API = 'https://sponsor.ajay.app/api/skipSegments/';
const SB_CATS = {
    sponsor: ['sponsor'],
    recommended: ['sponsor', 'selfpromo', 'interaction', 'intro', 'outro', 'preview'],
    all: ['sponsor', 'selfpromo', 'interaction', 'intro', 'outro', 'preview', 'music_offtopic', 'filler']
};
const SB_LABEL = { sponsor: 'sponsor', selfpromo: 'self-promo', interaction: 'reminder', intro: 'intro', outro: 'outro', preview: 'preview', music_offtopic: 'non-music', filler: 'filler' };

// raw = segments as received; segs = the usable, merged list for the current video length
const sb = { vid: null, catsKey: null, raw: [], segs: [], durKey: 0, skipped: new Set(), bound: new WeakSet(), warned: false };

// Simple Sponsor Skipper sends the category list in random order, so the request URL is not
// the same fixed string for every video and every user of the script.
function sbShuffled(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
}

async function sbHashPrefix(text) {
    const buf = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest('SHA-256', buf);
    return Array.from(new Uint8Array(hash)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('').slice(0, 4);
}

function sbVideoId() {
    if (location.pathname === '/watch') return new URLSearchParams(location.search).get('v');
    const m = /^\/(?:embed|v|live)\/([\w-]{6,})/.exec(location.pathname);
    return m ? m[1] : null;
}

// videoDuration = the video's length when the segment was submitted. If the video was edited or
// re-cut since, its timestamps point at the wrong moments (the official extension drops those too).
function sbNormalize(list, duration) {
    const a = list.filter(function (s) {
        return s && Array.isArray(s.segment) && s.segment.length === 2 &&
            isFinite(s.segment[0]) && isFinite(s.segment[1]) && s.segment[1] > s.segment[0] &&
            (s.votes == null || s.votes > -2) && (!s.actionType || s.actionType === 'skip') &&
            !(duration > 0 && s.videoDuration > 0 && Math.abs(s.videoDuration - duration) > 3);
    }).map(function (s) {
        return { start: s.segment[0], end: s.segment[1], cat: s.category, id: s.UUID || (s.segment[0] + '-' + s.segment[1]) };
    }).sort(function (x, y) { return x.start - y.start; });
    const out = [];
    for (let i = 0; i < a.length; i++) {
        const last = out[out.length - 1];
        if (last && a[i].start <= last.end) { if (a[i].end > last.end) last.end = a[i].end; }   // merge overlaps
        else out.push(a[i]);
    }
    return out;
}

function sbToast(text) {
    try {
        const old = document.getElementById('pyt-sb-toast'); if (old) old.remove();
        const el = document.createElement('div');
        el.id = 'pyt-sb-toast';
        el.textContent = text;
        el.style.cssText = 'position:fixed;left:16px;bottom:72px;z-index:2147483000;padding:6px 12px;background:rgba(33,33,33,.92);color:#fff;font:13px Roboto,Arial,sans-serif;border-radius:6px;pointer-events:none';
        (document.fullscreenElement || document.body || document.documentElement).appendChild(el);
        setTimeout(function () { if (el.parentNode) el.remove(); }, 2200);
    } catch (e) {}
}

function sbOnTime(e) {
    if (!SUITE_SETTINGS.sponsorBlock || !sb.raw.length) return;
    const v = e.target;
    if (v.paused || document.querySelector('.ad-showing')) return;
    // The real length is only known once metadata is in: (re)build the usable list then.
    const d = v.duration;
    if (isFinite(d) && d > 0 && sb.durKey !== Math.round(d)) { sb.durKey = Math.round(d); sb.segs = sbNormalize(sb.raw, d); }
    const t = v.currentTime;
    for (let i = 0; i < sb.segs.length; i++) {
        const s = sb.segs[i];
        if (t >= s.start && t < s.end - 0.05) {
            if (sb.skipped.has(s.id)) continue;           // already skipped once (user came back on purpose)
            sb.skipped.add(s.id);
            v.currentTime = s.end;
            sbToast('Skipped ' + (SB_LABEL[s.cat] || s.cat));
            break;
        }
        if (t < s.start - 0.5 && sb.skipped.has(s.id)) sb.skipped.delete(s.id);   // user rewound: re-arm
    }
}

function sbBind() {
    const v = document.querySelector('video.html5-main-video');
    if (v && !sb.bound.has(v)) { v.addEventListener('timeupdate', sbOnTime); sb.bound.add(v); }
}

async function sbLoad() {
    if (!SUITE_SETTINGS.sponsorBlock) { sb.raw = []; sb.segs = []; sb.vid = null; return; }
    const id = sbVideoId();
    const catsKey = SUITE_SETTINGS.sbCategories in SB_CATS ? SUITE_SETTINGS.sbCategories : 'recommended';
    if (!id) { sb.raw = []; sb.segs = []; sb.vid = null; return; }
    if (id === sb.vid && catsKey === sb.catsKey) { sbBind(); return; }
    sb.vid = id; sb.catsKey = catsKey; sb.raw = []; sb.segs = []; sb.durKey = 0; sb.skipped.clear();
    sbBind();
    try {
        const prefix = await sbHashPrefix(id);
        const url = SB_API + prefix + '?categories=' + encodeURIComponent(JSON.stringify(sbShuffled(SB_CATS[catsKey])));
        const r = await fetch(url, { headers: { 'Accept': 'application/json' }, credentials: 'omit', referrerPolicy: 'no-referrer' });
        if (sb.vid !== id) return;                       // navigated away while waiting
        if (!r.ok) return;                               // 404 = nothing submitted for this video
        const data = await r.json();
        const entry = Array.isArray(data) ? data.find(function (x) { return x && x.videoID === id; }) : null;
        if (entry && Array.isArray(entry.segments)) {
            sb.raw = entry.segments;
            const v = document.querySelector('video.html5-main-video');
            const d = v ? v.duration : NaN;
            sb.durKey = isFinite(d) && d > 0 ? Math.round(d) : 0;
            sb.segs = sbNormalize(sb.raw, sb.durKey ? d : 0);
        }
        sbBind();
    } catch (e) {
        if (!sb.warned) { sb.warned = true; console.warn('[PrivacySuite] SponsorBlock lookup failed (network/CSP):', e); }
    }
}

document.addEventListener('yt-navigate-finish', function () { sbLoad(); });
document.addEventListener('pyt-settings-changed', function () { sb.vid = null; sbLoad(); });
setInterval(function () { if (location.pathname === '/watch') { sbBind(); if (sbVideoId() !== sb.vid) sbLoad(); } }, 3000);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sbLoad, { once: true });
else sbLoad();

}); // END Module 14
} // end if YouTube


// ============================================================
// MODULE 15: YOUTUBE LINK CLEANER  (&pp=, &si=, &feature=)
// YouTube puts tracking into its own links. pp ("player params") is a base64 protobuf, and on a
// link from a search it holds the search itself: pp=ygUBdA%3D%3D is field 89 = "t". Copy that link
// and your search travels with it. si ties a shared link to whoever shared it; feature says where a
// click came from. None of the three changes what plays.
// YouTube navigates in two ways, so there are two places to clean:
//  - A left click goes through YouTube's router, which never reads the link: it pushState()s a URL
//    built from its own data, pp included. So the URL is cleaned inside history.pushState /
//    replaceState, and once more after each navigation, for a pushState another script saved
//    before this one wrapped it.
//  - Hover (status bar), "Copy link address", middle/Ctrl-click and drag use the href. So hrefs are
//    cleaned as YouTube writes them, and again when you reach for a link (that also covers links in
//    shadow roots, which no document-level observer sees).
// Kept on purpose: t, list, index, lc... (they change what plays) and ab_channel (ad blockers use
// it to allow-list a channel).
// ============================================================
if (YT_ON && !IN_FRAME) {
_safeRun('Module15:YouTubeLinkCleaner', function () {

const YT_TRACK_PARAMS = ['pp', 'si', 'feature'];
const YT_TRACK_HINT = /[?&](?:pp|si|feature)=/;                 // cheap test before any parsing
const YT_HOST = /^(?:[\w-]+\.)*(?:youtube\.com|youtube-nocookie\.com|youtu\.be)$/;
// Pages that show a video, a playlist or a channel. Elsewhere (/signin, /redirect...) "feature"
// can be part of how the page works, so those URLs keep everything.
const YT_CONTENT_PATH = /^\/(?:watch|playlist)$|^\/(?:shorts|live|clip|channel|c|user)\/|^\/@/;

// The URL without YouTube's tracking parameters, otherwise exactly as written: a relative href
// stays relative (the Shorts CSS matches a[href^="/shorts"]) and the other parameters keep their
// order and encoding (URLSearchParams would re-encode them). The same string when there is
// nothing to remove.
function stripYTTracking(raw) {
    if (typeof raw !== 'string' || !YT_TRACK_HINT.test(raw)) return raw;
    const q = raw.indexOf('?'), h = raw.indexOf('#');
    if (q === -1 || (h !== -1 && h < q)) return raw;            // the match was inside the #fragment
    let u;
    try { u = new URL(raw, location.href); } catch (e) { return raw; }
    if (!YT_HOST.test(u.hostname)) return raw;                  // another site's parameters are its own
    if (u.hostname !== 'youtu.be' && !YT_CONTENT_PATH.test(u.pathname)) return raw;
    const end = h === -1 ? raw.length : h;
    const parts = raw.slice(q + 1, end).split('&');
    const kept = parts.filter(function (p) { return YT_TRACK_PARAMS.indexOf(p.split('=')[0]) === -1; });
    if (kept.length === parts.length) return raw;
    return raw.slice(0, q) + (kept.length ? '?' + kept.join('&') : '') + raw.slice(end);
}

// --- Address bar ---
// Wrapped on History.prototype, so a call made through the prototype is seen as well. The state
// object passes through untouched: YouTube keeps its navigation data in it and reads it back on
// Back/Forward.
['pushState', 'replaceState'].forEach(function (name) {
    const orig = History.prototype[name];
    if (typeof orig !== 'function') return;
    History.prototype[name] = function (state, title, url) {
        if (url != null && SUITE_SETTINGS.cleanYouTubeLinks) {
            const s = String(url), c = stripYTTracking(s);
            if (c !== s) return orig.call(this, state, title, c);
        }
        return orig.apply(this, arguments);
    };
});
function cleanAddressBar() {
    if (!SUITE_SETTINGS.cleanYouTubeLinks) return;
    const cur = location.pathname + location.search + location.hash;
    const c = stripYTTracking(cur);
    if (c === cur) return;
    try { history.replaceState(history.state, '', c); } catch (e) {}
}

// --- Links ---
const TRACKED_LINK_SEL = 'a[href*="pp="], a[href*="si="], a[href*="feature="]';
function cleanLink(a) {
    const raw = a.getAttribute('href');
    const c = stripYTTracking(raw);
    if (c !== raw) a.setAttribute('href', c);
}
function cleanLinksIn(root) {
    if (root.tagName === 'A') cleanLink(root);
    const as = root.querySelectorAll ? root.querySelectorAll(TRACKED_LINK_SEL) : [];
    for (let i = 0; i < as.length; i++) cleanLink(as[i]);
}
// Its own observer: the shared one batches per frame and does not watch attributes. YouTube
// reuses items (results, recommendations) by rewriting their href, and fills new items before
// inserting them, so both href changes and added subtrees count. Runs before the next paint.
const linkObserver = new MutationObserver(function (records) {
    if (!SUITE_SETTINGS.cleanYouTubeLinks) return;
    for (let i = 0; i < records.length; i++) {
        const r = records[i];
        if (r.type === 'attributes') { if (r.target.tagName === 'A') cleanLink(r.target); continue; }
        for (let j = 0; j < r.addedNodes.length; j++) { if (r.addedNodes[j].nodeType === 1) cleanLinksIn(r.addedNodes[j]); }
    }
});
linkObserver.observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });

// The moment you reach for a link. composedPath() also sees into shadow roots.
function cleanLinkInEvent(e) {
    if (!SUITE_SETTINGS.cleanYouTubeLinks) return;
    const path = e.composedPath ? e.composedPath() : [];
    for (let i = 0; i < path.length; i++) { if (path[i].tagName === 'A') { cleanLink(path[i]); return; } }
}
['mouseover', 'focusin', 'mousedown', 'touchstart', 'contextmenu', 'auxclick'].forEach(function (t) {
    document.addEventListener(t, cleanLinkInEvent, { capture: true, passive: true });
});

document.addEventListener('yt-navigate-finish', cleanAddressBar);
window.addEventListener('popstate', function () { setTimeout(cleanAddressBar, 0); });   // after YouTube has handled it
document.addEventListener('pyt-settings-changed', function () {
    cleanAddressBar();
    if (SUITE_SETTINGS.cleanYouTubeLinks) cleanLinksIn(document);
});
// A page opened with pp in its URL (a pasted link): the request already carried it, so this only
// tidies the address bar, once the page is parsed rather than while YouTube starts up.
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cleanAddressBar, { once: true });
else cleanAddressBar();

}); // END Module 15
} // end if YouTube, top window

})(); // END IIFE
