// ==UserScript==
// @name         Google Privacy & YouTube Enhancement Suite
// @namespace    privacy-yt-suite
// @description  Google anti-tracking (/url, /goto-aware) + Endless scroll + Search blocklist + YouTube: search-only home, ad skip/block, SponsorBlock skipper, anti-Shorts, autoplay off, old UI, focus mode, grid, region setter
// @version      3.7.0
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
 * Google Privacy & YouTube Enhancement Suite v3.7.0
 *
 *  MODULE 1  Google Anti-Track (+ outbound tracking-param stripping)
 *  MODULE 2  YouTube Old Style UI            MODULE 8  Productivity (speed/theater/fullscreen)
 *  MODULE 3  Anti-Shorts (toggle)            MODULE 9  Remaining Time
 *  MODULE 4  Ad skip / mute / speed-up       MODULE 10 Focus Mode
 *  MODULE 6  Endless Google Scroll           MODULE 11 Search URL Cleaner
 *  MODULE 7  Region Setter                   MODULE 12 Search Blocklist (href + visible-domain)
 *  MODULE 13 Redirect-page skipper (Google /url, YouTube /redirect)
 *  MODULE 14 SponsorBlock skipper (privacy-preserving hash-prefix lookups)
 *  FEATURE   Search-only home, grid, hover-preview blocker + pause, autoplay-next off,
 *            search-shelf cleanup, reduce animations, settings panel (Alt+S / Ctrl+?)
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
 * Known limit: Google now returns random encrypted /goto links for normal results; the real URL can
 * only be recovered with GM_xmlhttpRequest (Tampermonkey), which this @grant none script cannot use.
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
    isYouTubeDesktop: location.hostname === '[www.youtube.com](https://www.youtube.com)',
    isYouTubeMobile: location.hostname === 'm.youtube.com',
    isYouTubeMusic: location.hostname === 'music.youtube.com',
    isGoogleSearch: /^(www\.)?google\.[a-z.]+$/.test(location.hostname),
});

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
    focusMode: true,
    autoFullscreen: false,
    blockedSites: '',
    presetSocialMedia: false,
    papyrusFont: true,
    hideShorts: true,
    searchAsHome: true,
    sponsorBlock: true,
    sbCategories: 'recommended',
    disableAutoplay: true,
    cleanSearchShelves: true,
    skipRedirectPages: true,
    cleanOutboundLinks: true,
    reduceMotion: false,
    settingsVersion: 2,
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
            return merged;
        }
    } catch (e) {}
    return Object.assign({}, DEFAULT_SETTINGS);
}
function _saveSettings(s) {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (e) {}
}
let SUITE_SETTINGS = _loadSettings();

// ============================================================
// SHARED: Utilities
// ============================================================
const _idle = typeof requestIdleCallback === 'function' ? requestIdleCallback : function (cb) { setTimeout(cb, 1); };
function _safeRun(label, fn) {
    try { fn(); } catch (e) { console.error('[PrivacySuite] ' + label + ' error:', e); }
}
function _appendToHead(el) { (document.head || document.documentElement).appendChild(el); }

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
:fullscreen #pyt-gear-btn, ::backdrop #pyt-gear-btn, .ytp-fullscreen #pyt-gear-btn { display: none !important; }

#pyt-settings-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); z-index: 2147483647; display: none; justify-content: center; align-items: center; font-family: 'Roboto', Arial, sans-serif; }
#pyt-settings-overlay.active { display: flex; }
#pyt-settings-panel { background: #212121; color: #eee; border-radius: 12px; padding: 28px 32px; min-width: 400px; max-width: 480px; max-height: 85vh; overflow-y: auto; box-shadow: 0 8px 32px rgba(0,0,0,0.5); }
#pyt-settings-panel h2 { margin: 0 0 20px 0; font-size: 18px; color: #ff4444; font-weight: 500; }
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
.pyt-input { background: #333; color: #eee; border: 1px solid #555; border-radius: 4px; padding: 4px 8px; font-size: 13px; width: 60px; text-align: center; outline: none; text-transform: uppercase; }
#pyt-settings-close { display: block; margin: 18px auto 0; padding: 8px 28px; background: #ff4444; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; }
#pyt-settings-close:hover { background: #cc3333; }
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
`;
_appendToHead(_globalStyleEl);

// --- Papyrus font ---
const _papyrusStyleEl = document.createElement('style');
_papyrusStyleEl.id = '__pyt_papyrus_font';
_papyrusStyleEl.textContent = [
    'html.pyt-papyrus body, html.pyt-papyrus div, html.pyt-papyrus p,',
    'html.pyt-papyrus span, html.pyt-papyrus a, html.pyt-papyrus li,',
    'html.pyt-papyrus td, html.pyt-papyrus th, html.pyt-papyrus input,',
    'html.pyt-papyrus textarea, html.pyt-papyrus select, html.pyt-papyrus button,',
    'html.pyt-papyrus h1, html.pyt-papyrus h2, html.pyt-papyrus h3,',
    'html.pyt-papyrus h4, html.pyt-papyrus h5, html.pyt-papyrus h6,',
    'html.pyt-papyrus label, html.pyt-papyrus cite, html.pyt-papyrus em,',
    'html.pyt-papyrus strong, html.pyt-papyrus blockquote, html.pyt-papyrus pre,',
    'html.pyt-papyrus code, html.pyt-papyrus figcaption, html.pyt-papyrus article,',
    'html.pyt-papyrus section, html.pyt-papyrus header, html.pyt-papyrus footer,',
    'html.pyt-papyrus nav, html.pyt-papyrus aside, html.pyt-papyrus main {',
    '    font-family: Papyrus, "Papyrus Condensed", fantasy !important;',
    '}',
    'html.pyt-papyrus body { font-size: 18px !important; line-height: 1.6 !important; }',
    'html.pyt-papyrus .g .VwiC3b, html.pyt-papyrus .g .IsZvec, html.pyt-papyrus .g .yXK7lf,',
    'html.pyt-papyrus .g .VwiC3b span, html.pyt-papyrus [data-sncf] { font-size: 16px !important; line-height: 1.5 !important; }',
    'html.pyt-papyrus h3, html.pyt-papyrus .LC20lb { font-size: 22px !important; }',
    'html.pyt-papyrus #video-title, html.pyt-papyrus #title,',
    'html.pyt-papyrus yt-formatted-string, html.pyt-papyrus .ytd-video-renderer,',
    'html.pyt-papyrus .ytd-channel-name, html.pyt-papyrus #info-strings,',
    'html.pyt-papyrus #description {',
    '    font-family: Papyrus, "Papyrus Condensed", fantasy !important;',
    '    font-size: 16px !important;',
    '}',
    '#pyt-settings-panel, #pyt-settings-panel * { font-family: "Roboto", Arial, sans-serif !important; }'
].join('\n');
_appendToHead(_papyrusStyleEl);

function applyPapyrusFont() {
    if (SUITE_SETTINGS.papyrusFont) document.documentElement.classList.add('pyt-papyrus');
    else document.documentElement.classList.remove('pyt-papyrus');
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
    panel.appendChild(_el('h2', { textContent: '⚡ Privacy & YouTube Suite v3.7.0' }));

    // Region & Search
    panel.appendChild(sectionTitle('Region & Search'));
    const regionControl = _el('div', { style: 'display:flex;gap:8px;align-items:center' });
    const regionInput = _el('input', { className: 'pyt-input', id: 'pyt-region', maxlength: '2', placeholder: 'US' });
    regionInput.value = SUITE_SETTINGS.region;
    regionControl.appendChild(regionInput);
    regionControl.appendChild(toggle('pyt-region-on', SUITE_SETTINGS.regionEnabled));
    panel.appendChild(settingRow('Region Override', 'Force YouTube/Google region (2-letter code, e.g. US, GB, DE)', regionControl));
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
        _el('div', { className: 'pyt-preset-sites', textContent: 'facebook.com, instagram.com, youtube.com, tiktok.com, x.com' }));
    panel.appendChild(presetRow);

    // Appearance
    panel.appendChild(sectionTitle('Appearance'));
    panel.appendChild(settingRow('Papyrus Font (Alt+P)', 'Classic Papyrus font + bigger text for readability',
        toggle('pyt-papyrus', SUITE_SETTINGS.papyrusFont)));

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
    panel.appendChild(settingRow('Focus Mode (Alt+F)', 'Hide sidebar, comments, end cards',
        toggle('pyt-focus', SUITE_SETTINGS.focusMode), true));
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
    panel.appendChild(settingRow('Reduce Animations', 'Hide click ripples and UI transitions for snappier navigation',
        toggle('pyt-reduce-motion', SUITE_SETTINGS.reduceMotion), true));

    // Links & Privacy
    panel.appendChild(sectionTitle('Links & Privacy'));
    panel.appendChild(settingRow('Skip Redirect Pages', 'Jump straight through google.com/url and youtube.com/redirect warning pages',
        toggle('pyt-skip-redirect', SUITE_SETTINGS.skipRedirectPages)));
    panel.appendChild(settingRow('Strip Tracking From Outbound Links', 'Remove utm_*, gclid, fbclid, srsltid ... when you click external links',
        toggle('pyt-clean-links', SUITE_SETTINGS.cleanOutboundLinks)));

    // Ads
    panel.appendChild(sectionTitle('Ad Handling'));
    panel.appendChild(settingRow('Blur Ads', 'Blur video during ad playback',
        toggle('pyt-adblur', SUITE_SETTINGS.adBlur), true));
    panel.appendChild(settingRow('Speed Up Ads (16x)', 'Fast-forward non-skippable ads',
        toggle('pyt-adspeed', SUITE_SETTINGS.adSpeedUp), true));
    panel.appendChild(settingRow('Block Hover Previews', 'Stop auto-playing thumbnails on hover',
        toggle('pyt-hover', SUITE_SETTINGS.hoverPreviewBlock), true));

    const closeBtn = _el('button', { id: 'pyt-settings-close', textContent: 'Save & Close' });
    panel.appendChild(closeBtn);
    panel.appendChild(_el('div', { className: 'pyt-shortcut-hint', textContent: 'Alt+S or Ctrl+? = settings · Alt+P = papyrus · Alt+F = focus · Alt+1‑4 = speed' }));

    _settingsOverlay.appendChild(panel);
    document.documentElement.appendChild(_settingsOverlay);

    _settingsOverlay.addEventListener('click', function (e) { if (e.target === _settingsOverlay) saveAndCloseSettings(); });
    closeBtn.addEventListener('click', saveAndCloseSettings);
    blockedTextarea.addEventListener('input', _updateBlockedCount);
    const presetSocialToggle = panel.querySelector('#pyt-preset-social');
    if (presetSocialToggle) presetSocialToggle.addEventListener('change', _updateBlockedCount);
    _updateBlockedCount();
}

function saveAndCloseSettings() {
    const $ = function (id) { return document.getElementById(id); };
    SUITE_SETTINGS.region = ($('pyt-region').value || '').toUpperCase().trim();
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
    SUITE_SETTINGS.gridColumns = parseInt($('pyt-grid').value) || 5;
    SUITE_SETTINGS.adBlur = $('pyt-adblur').checked;
    SUITE_SETTINGS.adSpeedUp = $('pyt-adspeed').checked;
    SUITE_SETTINGS.hoverPreviewBlock = $('pyt-hover').checked;
    SUITE_SETTINGS.sponsorBlock = $('pyt-sponsor').checked;
    SUITE_SETTINGS.sbCategories = $('pyt-sb-cats').value || 'recommended';
    SUITE_SETTINGS.disableAutoplay = $('pyt-noautoplay').checked;
    SUITE_SETTINGS.cleanSearchShelves = $('pyt-clean-search').checked;
    SUITE_SETTINGS.reduceMotion = $('pyt-reduce-motion').checked;
    SUITE_SETTINGS.skipRedirectPages = $('pyt-skip-redirect').checked;
    SUITE_SETTINGS.cleanOutboundLinks = $('pyt-clean-links').checked;
    _saveSettings(SUITE_SETTINGS);

    applyPapyrusFont();
    // Modules live inside this IIFE; they listen for this event to re-apply settings.
    document.dispatchEvent(new CustomEvent('pyt-settings-changed'));

    if (_settingsOverlay) _settingsOverlay.classList.remove('active');
}

function toggleSettingsPanel() {
    if (!_settingsOverlay) createSettingsPanel();
    _settingsOverlay.classList.toggle('active');
    if (_settingsOverlay.classList.contains('active')) _updateBlockedCount();
}

function _updateBlockedCount() {
    const el = document.getElementById('pyt-blocked-count');
    if (!el) return;
    const textarea = document.getElementById('pyt-blocked-sites');
    const lines = (textarea ? textarea.value : SUITE_SETTINGS.blockedSites || '').split('\n').filter(function (l) { return l.trim() && l.trim().indexOf('.') !== -1; });
    const presetToggle = document.getElementById('pyt-preset-social');
    const presetCount = presetToggle ? (presetToggle.checked ? 5 : 0) : (SUITE_SETTINGS.presetSocialMedia ? 5 : 0);
    const total = lines.length + presetCount;
    el.textContent = total > 0 ? total + ' domain' + (total > 1 ? 's' : '') + ' blocked' : 'No domains blocked';
}

// --- Floating gear (Google pages only; YouTube uses shortcuts) ---
const GEAR_SVG = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">'
    + '<path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/>'
    + '</svg>';

function createGearButton() {
    if (ENV.isYouTube) return true;
    if (document.getElementById('pyt-gear-btn')) return true;
    if (!document.body) return false;
    _gearButton = document.createElement('div');
    _gearButton.id = 'pyt-gear-btn';
    _gearButton.title = 'Suite Settings (Alt+S)';
    _gearButton.innerHTML = GEAR_SVG;
    _gearButton.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
        toggleSettingsPanel();
    });
    document.body.appendChild(_gearButton);
    return true;
}

let _gearPollTimer = ENV.isYouTube ? null : setInterval(function () {
    if (!document.body) return;
    if (createGearButton()) {
        clearInterval(_gearPollTimer);
        // slow watchdog in case Google removes it
        setInterval(function () { if (!document.getElementById('pyt-gear-btn')) createGearButton(); }, 5000);
    }
}, 300);

// --- Global keyboard handler (capture phase) ---
function handleGlobalKeys(e) {
    const tag = e.target.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable;

    // Settings shortcuts work everywhere (even inside the home search box)
    if (e.altKey && !e.ctrlKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault(); e.stopPropagation(); toggleSettingsPanel(); return;
    }
    if (e.ctrlKey && (e.key === '?' || (e.shiftKey && (e.key === '/' || e.code === 'Slash')))) {
        e.preventDefault(); e.stopPropagation(); toggleSettingsPanel(); return;
    }
    if (e.key === 'Escape' && _settingsOverlay && _settingsOverlay.classList.contains('active')) {
        e.preventDefault(); e.stopPropagation(); saveAndCloseSettings(); return;
    }
    if (typing) return;
    if (e.altKey && !e.ctrlKey && (e.key === 'p' || e.key === 'P')) {
        e.preventDefault(); e.stopPropagation();
        SUITE_SETTINGS.papyrusFont = !SUITE_SETTINGS.papyrusFont;
        _saveSettings(SUITE_SETTINGS);
        applyPapyrusFont();
        return;
    }
}
document.addEventListener('keydown', handleGlobalKeys, true);


// ============================================================
// MODULE 7: REGION SETTER
// ============================================================
_safeRun('Module7:RegionSetter', function () {
    if (!SUITE_SETTINGS.regionEnabled || !SUITE_SETTINGS.region) return;
    const region = SUITE_SETTINGS.region.toUpperCase();
    if (!/^[A-Z]{2}$/.test(region)) return;
    if (!ENV.isGoogleSearch && !ENV.isYouTube) return;
    const url = new URL(location.href);
    if (url.searchParams.get('gl') === region) return;
    if (ENV.isGoogleSearch && !location.pathname.startsWith('/search')) return;
    url.searchParams.set('gl', region);
    const redirectKey = '__pyt_region_set_' + region;
    if (sessionStorage.getItem(redirectKey) === location.pathname) return;
    sessionStorage.setItem(redirectKey, location.pathname);
    location.replace(url.toString());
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
    else if (ENV.isYouTube && p === '/redirect') target = q.get('q');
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

    const PRESETS = { socialMedia: ['facebook.com', 'instagram.com', 'youtube.com', 'tiktok.com', 'x.com', 'twitter.com'] };
    const RESULT_SELECTORS = '.g, .MjjYud, .tF2Cxc, video-voyager, .pkG3hd, .ct3b9e, .WlydOe, .SoaBEf, .JJZKK, [data-hveid]';

    function buildBlocklist() {
        const domains = [];
        const userSites = (SUITE_SETTINGS.blockedSites || '').split('\n');
        for (let i = 0; i < userSites.length; i++) {
            const d = userSites[i].trim().toLowerCase()
                .replace(/^\*?:?\/\/\*?\.?/, '').replace(/\/\*$/, '').replace(/^www\./, '');
            if (d && d.indexOf('.') !== -1) domains.push(d);
        }
        if (SUITE_SETTINGS.presetSocialMedia) {
            for (let j = 0; j < PRESETS.socialMedia.length; j++)
                if (domains.indexOf(PRESETS.socialMedia[j]) === -1) domains.push(PRESETS.socialMedia[j]);
        }
        return domains;
    }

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

    function decodeHref(href) {
        if (!href || href === '#') return null;
        if (href.startsWith('/url')) {
            const m = /[?&](?:q|url)=([^&]+)/.exec(href);
            return m ? decodeURIComponent(m[1]) : null;
        }
        if (href.startsWith('/search') || href.startsWith('/webhp') || href.startsWith('#')) return null;
        return href;
    }

    function scanResults(root) {
        const blocklist = buildBlocklist();
        if (blocklist.length === 0) return;

        // Strategy 1: known result containers
        const blocks = root.querySelectorAll(RESULT_SELECTORS);
        for (let i = 0; i < blocks.length; i++) {
            const block = blocks[i];
            if (block.dataset.pytBlocked) continue;
            const links = block.querySelectorAll('a[href]');
            for (let j = 0; j < links.length; j++) {
                const href = decodeHref(links[j].getAttribute('href'));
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
            const aHref = decodeHref(allLinks[k].getAttribute('href'));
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
setupAggresiveUglyLinkPreventer();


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
    // Google Images: tile links may be /goto tokens but carry the landing page in data-lpage
    if (a.pathname === '/goto' && a.dataset && a.dataset.lpage && /^https?:\/\//i.test(a.dataset.lpage)) a.href = a.dataset.lpage;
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
    if (a.dataset && a.dataset.ved) a.removeAttribute('data-ved');
    try { cleanAnchorExtras(a); } catch (err) {}
    updateReferrerPolicy(a);
    if (e.eventPhase === Event.CAPTURING_PHASE) { const eo = { capture: false, once: true }; a.addEventListener(e.type, handlePointerPress, eo); document.addEventListener(e.type, handlePointerPress, eo); }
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

// NOTE: this function is also stringified into the page context — keep it self-contained.
function getRealLinkFromGoogleUrl(a) {
    if (a.protocol !== 'https:' && a.protocol !== 'http:') return;
    var url, hn = a.hostname, pn = a.pathname;
    if ((hn === location.hostname || hn === '[www.google.com](https://www.google.com)') && (pn === '/url' || pn === '/local_url' || pn === '/searchurl/rr.html' || pn === '/linkredirect')) {
        url = /[?&](?:q|url|dest)=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]);
        url = /[?&](?:q|url)=((?:%2[Ff]|\/)[^&]+)/.exec(a.search); if (url) return a.origin + decodeURIComponent(url[1]);
        url = /[#&]url=(https?[:%][^&]+)/.exec(a.hash); if (url) return decodeURIComponent(url[1]);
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
    if ((hn === '[www.youtube.com](https://www.youtube.com)' || hn === 'youtube.com' || hn === 'm.youtube.com') && pn === '/redirect') { url = /[?&]q=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
    if ((hn === location.hostname || hn === '[www.google.com](https://www.google.com)') && pn === '/imgres') { url = /[?&]imgrefurl=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); url = /[?&]imgurl=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
    if ((hn === location.hostname || hn === '[www.google.com](https://www.google.com)') && pn.startsWith('/amp/s/')) { var ampUrl = pn.substring('/amp/s/'.length); if (ampUrl) return 'https://' + ampUrl + a.search + a.hash; }
    if (hn === 'scholar.google.com' && pn === '/scholar_url') { url = /[?&]url=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
    if (hn === 'translate.google.com' && pn === '/translate') { url = /[?&]u=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
}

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
if (ENV.isGoogleSearch && SUITE_SETTINGS.endlessGoogle) {
_safeRun('Module6:EndlessGoogle', function () {
    if (location.href.indexOf('tbm=isch') !== -1) return;
    if (location.pathname !== '/search') return;
    if (window.top !== window.self) return;

    const loadWindowSize = 1.6;
    const filtersAll = ['#foot', '#bottomads'];
    const filtersCol = filtersAll.concat(['#extrares', '#imagebox_bigimages']);

    const endlessCSS = document.createElement('style');
    endlessCSS.textContent = '.pyt-page-divider{position:relative;display:flex;flex-direction:row-reverse;align-items:center;margin:1.5em 0;color:#808080;font-size:13px}.pyt-page-divider::before{content:"";background-color:#dadce0;height:1px;width:100%;margin:0 1.5em}html[dark] .pyt-page-divider::before{background-color:#3c4043}html[dark] .pyt-page-divider{color:#9aa0a6}.pyt-endless-msg{position:fixed;bottom:12px;left:12px;padding:6px 14px;background:#1a73e8;color:#fff;font-size:12px;border-radius:6px;z-index:99999;display:none;font-family:Arial,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.15)}.pyt-endless-msg.shown{display:block}';

    let pageNumber = 1, prevScrollY = 0, nextPageLoading = false, noMoreResults = false, msgEl = null;

    function filterNode(node, filters) { for (let i = 0; i < filters.length; i++) { const child = node.querySelector(filters[i]); if (child && child.parentNode) child.parentNode.removeChild(child); } }

    function requestNextPage() {
        if (noMoreResults) return;
        const nextUrl = new URL(location.href); if (!nextUrl.searchParams.has('q')) return;
        nextPageLoading = true;
        nextUrl.searchParams.set('start', String(pageNumber * 10));
        if (msgEl) msgEl.classList.add('shown');
        fetch(nextUrl.href).then(function (r) { return r.text(); }).then(function (text) {
            const doc = new DOMParser().parseFromString(text, 'text/html');
            const content = doc.querySelector('#center_col') || doc.querySelector('#rcnt');
            if (!content || (!content.querySelector('#rso') && !content.querySelector('.g'))) { noMoreResults = true; nextPageLoading = false; if (msgEl) msgEl.classList.remove('shown'); return; }
            content.id = 'pyt_page_' + pageNumber; filterNode(content, filtersCol); content.style.marginLeft = '0';
            const divider = document.createElement('div'); divider.textContent = 'Page ' + (pageNumber + 1); divider.className = 'pyt-page-divider';
            const container = document.querySelector('#center_col') || document.querySelector('#rcnt');
            if (container) { container.appendChild(divider); container.appendChild(content); }
            pageNumber++; nextPageLoading = false; if (msgEl) msgEl.classList.remove('shown');
        }).catch(function (err) {
            nextPageLoading = false;
            console.warn('[PrivacySuite] Endless scroll error:', err);
            if (msgEl) {
                msgEl.textContent = 'Failed to load next page';
                msgEl.style.background = '#d93025';
                msgEl.classList.add('shown');
                setTimeout(function () { msgEl.classList.remove('shown'); msgEl.textContent = 'Loading next page...'; msgEl.style.background = '#1a73e8'; }, 3000);
            }
        });
    }

    function onScroll() {
        const y = window.scrollY; const delta = y - prevScrollY;
        if (!nextPageLoading && !noMoreResults && delta > 0 && y + window.innerHeight * loadWindowSize >= document.body.clientHeight) requestNextPage();
        prevScrollY = y;
    }

    function initEndless() {
        prevScrollY = window.scrollY; window.addEventListener('scroll', onScroll, { passive: true }); filterNode(document, filtersAll);
        _appendToHead(endlessCSS);
        msgEl = document.createElement('div'); msgEl.className = 'pyt-endless-msg'; msgEl.textContent = 'Loading next page...';
        document.body.appendChild(msgEl);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initEndless, { once: true });
    else initEndless();
});
}


// ============================================================
// YOUTUBE MODULES: SHARED INFRASTRUCTURE
// ============================================================
if (ENV.isYouTube) {
_safeRun('YouTube:SharedInit', function () {

// ---------- Static CSS (never rebuilt) ----------
const ytStyleEl = document.createElement('style');
ytStyleEl.id = '__privacy_yt_suite_styles';
let ytCSS = '';

// Ad blocking
ytCSS += '#masthead-ad,ytd-rich-item-renderer.style-scope.ytd-rich-grid-row #content:has(.ytd-display-ad-renderer),.video-ads.ytp-ad-module,tp-yt-paper-dialog:has(yt-mealbar-promo-renderer),yt-mealbar-promo-renderer,ytmusic-mealbar-promo-renderer,ytmusic-statement-banner-renderer,ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ads"],#related #player-ads,#related ytd-ad-slot-renderer,ytd-ad-slot-renderer,ytd-popup-container:has(a[href="/premium"]),ad-slot-renderer,ytm-companion-ad-renderer,#player-ads,#panels>ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ads"],.ytp-featured-product,ytd-merch-shelf-renderer,.ytp-suggested-action,ytd-in-feed-ad-layout-renderer,ytd-banner-promo-renderer,.ytp-ad-avatar-lockup-card,ytd-promoted-sparkles-web-renderer,ytd-statement-banner-renderer,.ytp-ad-action-interstitial,.ytp-ad-overlay-container,.ytp-ad-image-overlay,ytd-promoted-video-renderer,ytd-brand-video-singleton-renderer{display:none!important}';

// Watch-page scroll fix
ytCSS += 'ytd-page-manager,#page-manager.ytd-app{overflow-y:auto!important;overflow-x:hidden!important}ytd-app{overflow-y:auto!important}';
ytCSS += 'ytd-watch-flexy,ytd-watch-flexy #columns.ytd-watch-flexy,ytd-watch-flexy #primary.ytd-watch-flexy,ytd-watch-flexy #secondary.ytd-watch-flexy,ytd-watch-flexy #below.ytd-watch-flexy,ytd-watch-flexy #primary-inner.ytd-watch-flexy,ytd-watch-flexy #secondary-inner.ytd-watch-flexy{overflow:visible!important;max-height:none!important}';
ytCSS += 'ytd-watch-grid,ytd-watch-grid #primary.ytd-watch-grid,ytd-watch-grid #secondary.ytd-watch-grid,ytd-watch-grid #below.ytd-watch-grid{overflow:visible!important;max-height:none!important}';
ytCSS += 'ytd-watch-flexy[theater],ytd-watch-flexy[fullscreen]{overflow:visible!important}.ytp-fullscreen-grid{overflow:visible!important}';
ytCSS += 'html[watch-active] body,html body.watch-active{overflow-y:auto!important}ytd-watch-flexy:not([theater]):not([fullscreen]){min-height:0!important}';

// "Still watching?" popup
ytCSS += 'yt-confirm-dialog-renderer[dialog-type="confirm-interrupt"],tp-yt-paper-dialog:has(yt-confirm-dialog-renderer){display:none!important}';

// Focus mode
ytCSS += 'html.pyt-focus-mode ytd-watch-flexy #secondary.ytd-watch-flexy,html.pyt-focus-mode ytd-watch-flexy #related,html.pyt-focus-mode ytd-watch-next-secondary-results-renderer,html.pyt-focus-mode ytd-compact-video-renderer,html.pyt-focus-mode ytd-compact-radio-renderer{display:none!important}';
ytCSS += 'html.pyt-focus-mode #comments,html.pyt-focus-mode ytd-comments#comments{display:none!important}';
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
    'ytm-pivot-bar-item-renderer:has(.pivot-shorts),ytd-mini-guide-entry-renderer[aria-label="Shorts"],a.yt-simple-endpoint.style-scope.ytd-guide-entry-renderer[title="Shorts"],ytd-reel-shelf-renderer.style-scope:is(.ytd-item-section-renderer,.ytd-structured-description-content-renderer),ytd-rich-shelf-renderer[is-shorts],ytm-rich-section-renderer:has(a[href^="/shorts"]),ytm-reel-shelf-renderer:has(a[href^="/shorts"]),grid-shelf-view-model.ytGridShelfViewModelHost:has(a[href^="/shorts"]),[is-short],[is-shorts-grid] ytd-continuation-item-renderer,ytd-video-renderer:has(a[href^="/shorts"]),ytd-reel-item-renderer:has(a[href^="/shorts"]),ytd-rich-item-renderer:has(a[href^="/shorts"]),ytd-grid-video-renderer:has(a[href^="/shorts"]),ytd-compact-video-renderer:has(a[href^="/shorts"]),ytd-search ytd-shelf-renderer:has(a[href^="/shorts"]),ytm-reel-item-renderer:has(a[href^="/shorts"]),ytm-video-with-context-renderer:has(a[href^="/shorts"]),ytm-compact-video-renderer:has(a[href^="/shorts"]),.ytGridShelfViewModelGridShelfItem:has(a[href^="/shorts"]),ytd-browse ytd-item-section-renderer:has(yt-img-shadow#avatar):has(div#title-text):has(ytd-video-renderer):has(a[href^="/shorts"]){display:none!important}');

const adBlurStyleEl = makeToggleStyle('pyt-ad-blur-style',
    '#movie_player.ad-showing video.html5-main-video{filter:blur(40px) opacity(0.3) grayscale(0.8)!important;transition:filter 0.3s ease!important}#movie_player.ad-showing .ytp-ad-text,#movie_player.ad-showing .ytp-ad-preview-container{filter:blur(3px) opacity(0.4)!important}');

const hoverStyleEl = makeToggleStyle('pyt-hover-block-style',
    'body:not([page-type="watch"]) ytd-moving-thumbnail-renderer,body:not([page-type="watch"]) .ytd-moving-thumbnail-renderer,ytd-thumbnail-overlay-loading-preview-renderer,.ytd-thumbnail-overlay-loading-preview-renderer,ytd-video-preview:not(#player-container ytd-video-preview),.ytd-video-preview:not(#player-container .ytd-video-preview),#video-preview-container:not(#player-container #video-preview-container),.video-preview-container:not(#player-container .video-preview-container),ytd-channel-video-player-renderer,#c4-player,ytd-player[context*="CHANNEL_TRAILER"]{display:none!important;visibility:hidden!important;height:0!important;width:0!important;overflow:hidden!important;pointer-events:none!important}ytd-thumbnail img,.ytd-thumbnail img{transition:none!important;opacity:1!important}');

// Search-results "sneaky recommendations" (idea: youtube-classic) + sponsored/merch units
const searchShelvesStyleEl = makeToggleStyle('pyt-search-shelves-style',
    'ytd-search ytd-shelf-renderer,ytd-search ytd-horizontal-card-list-renderer,ytd-search ytd-reel-shelf-renderer,ytd-search ytd-secondary-search-container-renderer,ytd-search ytd-search-pyv-renderer,ytd-search ytd-promoted-sparkles-text-search-renderer,ytd-search grid-shelf-view-model,ytm-search ytm-shelf-renderer,ytm-search ytm-reel-shelf-renderer{display:none!important}');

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
    css += '@media(max-width:1200px){' + B + ' ytd-rich-grid-renderer,' + S + ' ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:3!important}}';
    css += '@media(min-width:1201px) and (max-width:1600px){' + B + ' ytd-rich-grid-renderer,' + S + ' ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:4!important}}';
    css += '@media(min-width:1601px){' + B + ' ytd-rich-grid-renderer,' + S + ' ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:' + cols + '!important}}';
    return css;
}

function applyStyleToggles() {
    hideShortsStyleEl.media = SUITE_SETTINGS.hideShorts ? 'all' : 'not all';
    adBlurStyleEl.media = SUITE_SETTINGS.adBlur ? 'all' : 'not all';
    hoverStyleEl.media = SUITE_SETTINGS.hoverPreviewBlock ? 'all' : 'not all';
    searchShelvesStyleEl.media = SUITE_SETTINGS.cleanSearchShelves ? 'all' : 'not all';
    reduceMotionStyleEl.media = SUITE_SETTINGS.reduceMotion ? 'all' : 'not all';
    const cols = SUITE_SETTINGS.gridColumns || 5;
    const css = buildGridCSS(cols);
    if (gridStyleEl.textContent !== css) gridStyleEl.textContent = css;
}
applyStyleToggles();


// ============================================================
// MODULE 3: SHORTS REDIRECT (gated by hideShorts)
// ============================================================
function redirectShorts() {
    if (!SUITE_SETTINGS.hideShorts) return;
    if (location.pathname.indexOf('/shorts/') !== -1)
        location.replace(location.href.replace('/shorts/', '/watch?v='));
}
redirectShorts();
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
        if (q) location.href = '/results?search_query=' + encodeURIComponent(q);
    }
    input.addEventListener('keydown', function (e) {
        e.stopPropagation();                         // keep YouTube hotkeys from eating keystrokes
        if (e.key === 'Enter') { e.preventDefault(); go(); }
    });
    input.addEventListener('keyup', function (e) { e.stopPropagation(); });
    input.addEventListener('keypress', function (e) { e.stopPropagation(); });
    btn.addEventListener('click', go);
    form.appendChild(input); form.appendChild(btn);
    inner.appendChild(title); inner.appendChild(form);
    wrap.appendChild(inner);
    const hint = document.createElement('div'); hint.className = 'pyt-home-search-hint'; hint.textContent = 'Alt+S = settings';
    wrap.appendChild(hint);
    return wrap;
}

function applySearchHome() {
    const on = !!SUITE_SETTINGS.searchAsHome && location.pathname === '/';
    document.documentElement.classList.toggle('pyt-search-home', on);   // works at document-start
    const existing = document.getElementById('pyt-home-search');
    if (!on) { if (existing) existing.remove(); return; }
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
let _cachedPlayerEl = null, _lastAdState = false, _playerMutedBeforeAd = null, _preAdPlaybackRate = 1;

function _getPlayerEl() { return document.querySelector('.html5-video-player'); }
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

function skipVideoAd() {
    if (location.pathname.startsWith('/shorts/')) return;
    const adShowing = document.querySelector('.ad-showing');
    const pieCountdown = !adShowing ? document.querySelector('.ytp-ad-timed-pie-countdown-container') : null;
    const surveyQuestions = (!adShowing && !pieCountdown) ? document.querySelector('.ytp-ad-survey-questions') : null;
    const isInAd = !!(adShowing || pieCountdown || surveyQuestions);
    const adVideo = document.querySelector('#movie_player video.html5-main-video, #ytd-player video.html5-main-video, #song-video video.html5-main-video');

    if (!isInAd) {
        if (_lastAdState && adVideo) {
            if (_playerMutedBeforeAd === false) _clickUnmute();
            if (adVideo.playbackRate !== _preAdPlaybackRate) adVideo.playbackRate = _preAdPlaybackRate;
            _playerMutedBeforeAd = null;
        }
        _lastAdState = false; return;
    }

    if (!_lastAdState && adVideo) {
        if (_playerMutedBeforeAd === null) {
            _playerMutedBeforeAd = _isMutedViaButton();
            if (_playerMutedBeforeAd === null) _playerMutedBeforeAd = adVideo.muted;
            _preAdPlaybackRate = adVideo.playbackRate;
        }
    }

    if (!ENV.isYouTubeMobile) { _clickMute(); if (adVideo && !adVideo.muted) { adVideo.muted = true; adVideo.volume = 0; } }
    if (SUITE_SETTINGS.adSpeedUp && adVideo) adVideo.playbackRate = 16;

    const skipButton = document.querySelector(
        '.ytp-ad-skip-button, .ytp-skip-ad-button, .ytp-ad-skip-button-modern, ' +
        'button.ytp-ad-skip-button-modern, .ytp-ad-skip-button-slot button, ' +
        'button[class*="ytp-ad-skip"], .ytp-ad-skip-button-text'
    );

    if (skipButton) {
        skipButton.click();
        if (adVideo && adVideo.duration && adVideo.currentTime > 0.5) adVideo.currentTime = adVideo.duration;
        if (!_lastAdState) {
            try {
                if (!_cachedPlayerEl) _cachedPlayerEl = document.querySelector('#ytd-player');
                const player = (ENV.isYouTubeMobile || ENV.isYouTubeMusic) ? document.querySelector('#movie_player') : (_cachedPlayerEl && _cachedPlayerEl.getPlayer ? _cachedPlayerEl.getPlayer() : null);
                if (player && !ENV.isYouTubeMusic) {
                    const vd = player.getVideoData(); const start = Math.floor(player.getCurrentTime());
                    if (_cachedPlayerEl && _cachedPlayerEl.loadVideoWithPlayerVars) _cachedPlayerEl.loadVideoWithPlayerVars({ videoId: vd.video_id, start: start });
                    else if (_cachedPlayerEl && _cachedPlayerEl.loadVideoByPlayerVars) _cachedPlayerEl.loadVideoByPlayerVars({ videoId: vd.video_id, start: start });
                }
            } catch (e) {}
        }
    } else if (adVideo && adVideo.duration) adVideo.currentTime = adVideo.duration;
    _lastAdState = true;
}

function closeAdOverlays() {
    const containers = document.querySelectorAll('ytd-popup-container'); let removed = false;
    for (let i = containers.length; i--;) {
        if (containers[i].querySelector('a[href="/premium"]') || containers[i].querySelector('.ytd-enforcement-message-view-model')) { containers[i].remove(); removed = true; }
    }
    if (removed) {
        const bds = document.getElementsByTagName('tp-yt-iron-overlay-backdrop');
        for (let j = bds.length; j--;) { bds[j].className = ''; bds[j].removeAttribute('opened'); bds[j].remove(); }
        const vid = document.querySelector('video.html5-main-video'); if (vid && vid.paused) try { vid.play(); } catch (e) {}
    }
}

function dismissStillWatching() {
    const confirmBtn = document.querySelector('yt-confirm-dialog-renderer #confirm-button button, .yt-confirm-dialog-renderer #confirm-button yt-button-shape button');
    if (confirmBtn) { confirmBtn.click(); const vid = document.querySelector('video.html5-main-video'); if (vid && vid.paused) try { vid.play(); } catch (e) {} }
}

function removeReelAds() { const parent = document.querySelector('ytd-reel-video-renderer'); if (parent && parent.querySelector('.ytd-ad-slot-renderer')) parent.remove(); }

let _adCheckInterval = null, _adIdleTicks = 0;
function adCheckTick() {
    try { skipVideoAd(); } catch (e) {} try { closeAdOverlays(); } catch (e) {} try { dismissStillWatching(); } catch (e) {}
    if (_lastAdState) _adIdleTicks = 0; else _adIdleTicks++;
    const nextInterval = _adIdleTicks < 20 ? 500 : (_adIdleTicks < 60 ? 1000 : 2000);   // adaptive polling
    clearTimeout(_adCheckInterval); _adCheckInterval = setTimeout(adCheckTick, nextInterval);
}

function initUnifiedYTObserver() {
    let homeTimer = null;
    registerMutationCallback(function (mutations) {
        // (a) enforcement popups / backdrops
        for (let i = 0; i < mutations.length; i++) {
            const added = mutations[i].addedNodes;
            for (let j = 0; j < added.length; j++) {
                const node = added[j];
                if (node.nodeType !== 1) continue;
                if (node.querySelector) {
                    const popup = node.querySelector('.ytd-enforcement-message-view-model');
                    if (popup && popup.parentNode) {
                        popup.parentNode.remove();
                        const bds = document.getElementsByTagName('tp-yt-iron-overlay-backdrop');
                        for (let k = bds.length; k--;) bds[k].remove();
                        const vid = document.querySelector('video.html5-main-video');
                        if (vid && vid.paused) try { vid.play(); } catch (e) {}
                    }
                }
                if (node.tagName === 'TP-YT-IRON-OVERLAY-BACKDROP') {
                    node.remove();
                    const vid2 = document.querySelector('video.html5-main-video');
                    if (vid2 && vid2.paused) try { vid2.play(); } catch (e) {}
                }
            }
        }
        // (b) keep the search-home block alive if YouTube re-renders the page
        if (SUITE_SETTINGS.searchAsHome && location.pathname === '/') {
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
// AUTOPLAY-NEXT OFF + HOVER-PREVIEW PAUSE
// (idea: lumynou5/YouTube Disable Autoplaying). We do NOT delete the preview player: the author
// found that makes YouTube think a video is playing and pollutes watch history. We only pause it.
// ============================================================
function disableAutoplayNext() {
    if (!SUITE_SETTINGS.disableAutoplay || location.pathname !== '/watch') return;
    const on = document.querySelectorAll('.ytp-autonav-toggle-button[aria-checked="true"], .ytm-autonav-toggle-button-container[aria-pressed="true"]');
    for (let i = 0; i < on.length; i++) { if (on[i].offsetParent) { try { on[i].click(); } catch (e) {} } }
}

document.addEventListener('play', function (e) {
    if (!SUITE_SETTINGS.hoverPreviewBlock) return;
    const v = e.target;
    if (v && v.tagName === 'VIDEO' && v.closest && v.closest('ytd-video-preview, ytd-moving-thumbnail-renderer')) {
        try { v.pause(); } catch (err) {}
    }
}, true);


// ============================================================
// MODULE 8: PRODUCTIVITY (speed / theater / fullscreen)
// ============================================================
let _speedApplied = false;
function applyDefaultSpeed() {
    if (_speedApplied || location.pathname !== '/watch') return;
    const vid = document.querySelector('video.html5-main-video'); if (!vid) return;
    const ts = SUITE_SETTINGS.defaultSpeed || 1.0;
    if (ts !== 1.0 && vid.readyState >= 1 && !document.querySelector('.ad-showing')) { vid.playbackRate = ts; _speedApplied = true; }
}

function applyAutoTheater() {
    if (!SUITE_SETTINGS.autoTheater || location.pathname !== '/watch') return;
    const wf = document.querySelector('ytd-watch-flexy');
    if (wf && !wf.hasAttribute('theater') && !wf.hasAttribute('fullscreen')) { const btn = document.querySelector('.ytp-size-button'); if (btn) btn.click(); }
}

// Auto-fullscreen fallback chain: synthetic 'f' key -> button click -> Fullscreen API
let _fullscreenApplied = false, _fullscreenRetryTimer = null, _fullscreenRetryCount = 0;
const _FULLSCREEN_MAX_RETRIES = 8;

function _isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }

function applyAutoFullscreen() {
    if (!SUITE_SETTINGS.autoFullscreen || location.pathname !== '/watch') return;
    if (_fullscreenApplied) return;
    if (document.querySelector('.ad-showing')) return;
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
    document.documentElement.classList.toggle('pyt-focus-mode', !!SUITE_SETTINGS.focusMode);
}

// --- YouTube-only shortcuts (Alt+F focus, Alt+1..4 speed) ---
const SPEED_MAP = { '1': 1, '2': 1.5, '3': 2, '4': 3 };
function handleYTKeys(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;

    if (e.altKey && (e.key === 'f' || e.key === 'F')) {
        e.preventDefault();
        SUITE_SETTINGS.focusMode = !SUITE_SETTINGS.focusMode;
        _saveSettings(SUITE_SETTINGS);
        applyFocusMode();
        return;
    }
    if (e.altKey && SPEED_MAP[e.key] && location.pathname === '/watch') {
        e.preventDefault();
        const vid = document.querySelector('video.html5-main-video');
        if (vid) { vid.playbackRate = SPEED_MAP[e.key]; SUITE_SETTINGS.defaultSpeed = SPEED_MAP[e.key]; _saveSettings(SUITE_SETTINGS); }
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
    setInterval(applySearchHome, 1000);   // keeps class/overlay in sync with the URL

    fixWatchPageScroll(); observeScrollElements(); applyFocusMode(); applySearchHome();

    function onNavigate() {
        fixWatchPageScroll();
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
} // end if ENV.isYouTube


// ============================================================
// MODULE 2: YOUTUBE OLD STYLE UI (Non-Rounded Design v6.1.2)
// ============================================================
if (ENV.isYouTubeDesktop) {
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
    static onNewScript(mutations) { for (const mut of mutations) { for (const node of mut.addedNodes) { YTP.bruteforce(); } } }
    static start() { this.observer.observe(document, { childList: true, subtree: true }); }
    static stop() { this.observer.disconnect(); }
    static bruteforce() { if (!window.yt || !window.yt.config_) return; this.mergeDeep(window.yt.config_, this._config); }
    static setCfgMulti(configs) { this.mergeDeep(this._config, configs); }
    static setExpMulti(exps) { if (!("EXPERIMENT_FLAGS" in this._config)) this._config.EXPERIMENT_FLAGS = {}; this.mergeDeep(this._config.EXPERIMENT_FLAGS, exps); }
    static decodePlyrFlags(flags) { const obj = {}, d = flags.split("&"); for (let i = 0; i < d.length; i++) { const f = d[i].split("="); obj[f[0]] = f[1]; } return obj; }
    static encodePlyrFlags(flags) { const k = Object.keys(flags); let r = ""; for (let i = 0; i < k.length; i++) { if (i > 0) r += "&"; r += k[i] + "=" + flags[k[i]]; } return r; }
    static setPlyrFlags(flags) {
        if (!window.yt || !window.yt.config_ || !window.yt.config_.WEB_PLAYER_CONTEXT_CONFIGS) return;
        const cc = window.yt.config_.WEB_PLAYER_CONTEXT_CONFIGS;
        if (!("WEB_PLAYER_CONTEXT_CONFIGS" in this._config)) this._config.WEB_PLAYER_CONTEXT_CONFIGS = {};
        for (const cfg in cc) {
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
YTP.start(); YTP.setCfgMulti(CONFIGS); YTP.setExpMulti(EXPFLAGS); YTP.setPlyrFlags(PLYRFLAGS);

// Own <style> so it is independent of the suite's other style elements
const oldStyleEl = document.createElement('style');
oldStyleEl.id = '__pyt_old_style_ui';
oldStyleEl.textContent = 'html[dark]{--yt-spec-general-background-a:#181818!important;--yt-spec-general-background-b:#0f0f0f!important;--yt-spec-brand-background-primary:rgba(33,33,33,0.98)!important;--yt-spec-brand-background-solid:#272727!important;--yt-spec-10-percent-layer:rgba(255,255,255,0.1)!important}html:not([dark]){--yt-spec-general-background-a:#f9f9f9!important;--yt-spec-general-background-b:#f1f1f1!important;--yt-spec-brand-background-primary:rgba(255,255,255,0.98)!important;--yt-spec-brand-background-solid:#fff!important;--yt-spec-10-percent-layer:rgba(0,0,0,0.1)!important}ytd-masthead{background:var(--yt-spec-brand-background-solid)!important}ytd-app{background:var(--yt-spec-general-background-a)!important}#background.ytd-masthead,ytd-mini-guide-renderer,ytd-mini-guide-entry-renderer,#endpoint.yt-simple-endpoint.ytd-guide-entry-renderer.style-scope{background-color:var(--yt-spec-brand-background-solid)!important}#cinematics.ytd-watch-flexy{display:none!important}.style-scope.ytd-rich-item-renderer,ytd-thumbnail-overlay-toggle-button-renderer.style-scope.ytd-thumbnail{border-radius:2px!important}ytd-thumbnail[size="large"] a.ytd-thumbnail,ytd-thumbnail[size="large"]::before,ytd-thumbnail[size="medium"] a.ytd-thumbnail,ytd-thumbnail[size="medium"]::before{border-radius:0!important}#container.ytd-searchbox,.ytSearchboxComponentInputBox{border-radius:2px 0 0 2px!important}#search-icon-legacy.ytd-searchbox,.ytSearchboxComponentSearchButton{border-radius:0 2px 2px 0!important}yt-chip-cloud-chip-renderer{height:32px!important;border-radius:16px!important}ytd-menu-popup-renderer,.ytSheetViewModelContextual{border-radius:2px!important}#tooltip.tp-yt-paper-tooltip,.ytp-settings-menu{border-radius:2px!important}.ytp-videowall-still-image,ytd-multi-page-menu-renderer,#ytd-player.ytd-watch-flexy{border-radius:0!important}ytd-live-chat-frame[rounded-container],iframe.style-scope.ytd-live-chat-frame{border-radius:0!important}ytd-engagement-panel-section-list-renderer{border-radius:0!important}ytd-playlist-panel-renderer[modern-panels]:not([within-miniplayer]) #container.ytd-playlist-panel-renderer{border-radius:0!important}.yt-spec-button-shape-next--size-m{border-radius:2px!important;text-transform:uppercase!important}.yt-spec-button-shape-next--mono.yt-spec-button-shape-next--filled{border-radius:2px!important;text-transform:uppercase!important}#subscribe-button ytd-subscribe-button-renderer button{background:#ff0000!important;border-radius:2px!important;text-transform:uppercase!important}yt-interaction.ytd-guide-entry-renderer,ytd-guide-entry-renderer,ytd-mini-guide-entry-renderer{border-radius:0!important}ytd-guide-entry-renderer[guide-refresh]{width:100%!important}.ytp-progress-bar .ytp-scrubber-button{opacity:0!important}.ytp-progress-bar:hover .ytp-scrubber-button{opacity:1!important}.ytp-cairo-refresh-signature-moments .ytp-play-progress,.ytp-play-progress,.html5-play-progress,.YtProgressBarLineProgressBarPlayedRefresh{background:#ff0000!important}.ytp-fine-scrubbing-container{display:none!important}#background.ytd-masthead{opacity:1!important}';
_appendToHead(oldStyleEl);

function restoreTrending() {
    try {
        const d = { "navigationEndpoint": { "commandMetadata": { "webCommandMetadata": { "url": "/feed/explore", "webPageType": "WEB_PAGE_TYPE_BROWSE", "apiUrl": "/youtubei/v1/browse" } }, "browseEndpoint": { "browseId": "FEtrending" } }, "icon": { "iconType": "EXPLORE" }, "formattedTitle": { "simpleText": "Explore" }, "accessibility": { "accessibilityData": { "label": "Explore" } }, "isPrimary": true };
        const g = document.querySelector('#items > ytd-guide-entry-renderer:nth-child(2)'); if (g) g.data = d;
        const m = document.querySelector('#items > ytd-mini-guide-entry-renderer:nth-child(2)'); if (m) m.data = d;
    } catch (e) {}
}
function waitForElm(sel) {
    return new Promise(function (resolve) {
        if (document.querySelector(sel)) return resolve();
        const obs = new MutationObserver(function () { if (document.querySelector(sel)) { resolve(); obs.disconnect(); } });
        obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
    });
}
waitForElm("#items.ytd-guide-section-renderer").then(restoreTrending);
waitForElm("#items.ytd-mini-guide-section-renderer").then(restoreTrending);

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
} // end if ENV.isYouTubeDesktop


// ============================================================
// MODULE 14: SPONSORBLOCK SKIPPER   (replaces the removed Age Bypass)
// Idea + API usage: "Simple Sponsor Skipper" by mthsk. Privacy: only the first 4 hex chars of
// SHA-256(videoID) are sent; the full ID is matched locally against the returned candidates.
// Runs in page context via fetch(); if YouTube's CSP/CORS blocks it, it fails silently (console warning once).
// ============================================================
if (ENV.isYouTube && !ENV.isYouTubeMusic) {
_safeRun('Module14:SponsorBlock', function () {

const SB_API = 'https://sponsor.ajay.app/api/skipSegments/';
const SB_CATS = {
    sponsor: ['sponsor'],
    recommended: ['sponsor', 'selfpromo', 'interaction', 'intro', 'outro', 'preview'],
    all: ['sponsor', 'selfpromo', 'interaction', 'intro', 'outro', 'preview', 'music_offtopic', 'filler']
};
const SB_LABEL = { sponsor: 'sponsor', selfpromo: 'self-promo', interaction: 'reminder', intro: 'intro', outro: 'outro', preview: 'preview', music_offtopic: 'non-music', filler: 'filler' };

const sb = { vid: null, catsKey: null, segs: [], skipped: new Set(), bound: new WeakSet(), warned: false };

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

function sbNormalize(list) {
    const a = list.filter(function (s) {
        return s && Array.isArray(s.segment) && s.segment.length === 2 &&
            isFinite(s.segment[0]) && isFinite(s.segment[1]) && s.segment[1] > s.segment[0] &&
            (s.votes == null || s.votes > -2) && (!s.actionType || s.actionType === 'skip');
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
    if (!SUITE_SETTINGS.sponsorBlock || !sb.segs.length) return;
    const v = e.target;
    if (v.paused || document.querySelector('.ad-showing')) return;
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
    if (!SUITE_SETTINGS.sponsorBlock) { sb.segs = []; sb.vid = null; return; }
    const id = sbVideoId();
    const catsKey = SUITE_SETTINGS.sbCategories in SB_CATS ? SUITE_SETTINGS.sbCategories : 'recommended';
    if (!id) { sb.segs = []; sb.vid = null; return; }
    if (id === sb.vid && catsKey === sb.catsKey) { sbBind(); return; }
    sb.vid = id; sb.catsKey = catsKey; sb.segs = []; sb.skipped.clear();
    sbBind();
    try {
        const prefix = await sbHashPrefix(id);
        const url = SB_API + prefix + '?categories=' + encodeURIComponent(JSON.stringify(SB_CATS[catsKey]));
        const r = await fetch(url, { headers: { 'Accept': 'application/json' }, credentials: 'omit', referrerPolicy: 'no-referrer' });
        if (sb.vid !== id) return;                       // navigated away while waiting
        if (!r.ok) return;                               // 404 = nothing submitted for this video
        const data = await r.json();
        const entry = Array.isArray(data) ? data.find(function (x) { return x && x.videoID === id; }) : null;
        if (entry && Array.isArray(entry.segments)) sb.segs = sbNormalize(entry.segments);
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

})(); // END IIFE
