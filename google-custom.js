// ==UserScript==
// @name         google-custom
// @namespace    google-custom
// @description  v4 minimalist + power-user suite: Google anti-tracking + cleanURL + endless scroll + search blocklist + YouTube old-UI + anti-shorts + hardened ad skip/mute/speed + age bypass + region setter + grid + focus mode + remaining time + playback resume + Drive/Gmail link unwrap
// @version      4.3.2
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
// @downloadURL  https://raw.githubusercontent.com/achma-learning/userscripts/main/google-custom.js
// @updateURL    https://raw.githubusercontent.com/achma-learning/userscripts/main/google-custom.js
// ==/UserScript==

/*
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║                     google-custom v4.0.0                        ║
 * ║    privacy-respecting · focus-first · digital-minimalist        ║
 * ╠══════════════════════════════════════════════════════════════════╣
 * ║  MODULE 1:  Google Anti-Track (Don't Track Me Google v4.30+)    ║
 * ║  MODULE 2:  YouTube Old Style UI (Non-Rounded Design v6.1.2)    ║
 * ║  MODULE 3:  YouTube Anti-Shorts + Shorts Redirect               ║
 * ║  MODULE 4:  YouTube Ad Skip / Mute / SpeedUp (FairBlock-hardened)║
 * ║  MODULE 5:  YouTube Age Restriction Bypass (v2.5.9)             ║
 * ║  MODULE 6:  Google Endless Scroll (Infinite Search Pages)       ║
 * ║  MODULE 7:  YouTube & Google Region Setter                      ║
 * ║  MODULE 8:  YouTube Productivity Tools                          ║
 * ║  MODULE 9:  Remaining Time HUD (centered, glow, fullscreen-safe)║
 * ║  MODULE 10: Focus Mode (hide distractions on watch page)        ║
 * ║  MODULE 11: Google Search URL Cleaner (strip tracking params)   ║
 * ║  MODULE 12: Google Search Blocklist (hide sites from results)   ║
 * ║  MODULE 13: YouTube Playback Resume (Plox-style, local only)    ║
 * ║  MODULE 14: Drive/Gmail/Search URL Unwrap (out-of-domain hops)  ║
 * ║  MODULE 15: Google Search Two-Column Layout (AC-Baidu inspired) ║
 * ║  FEATURE:   5-Column Home/Subscriptions Grid Layout             ║
 * ║  FEATURE:   Hover Preview Blocker (enhanced)                    ║
 * ║  FEATURE:   Settings Panel (Ctrl+?) + Floating Gear Button      ║
 * ╚══════════════════════════════════════════════════════════════════╝
 *
 * v4.3.2 — YouTube dialog fixes (ported from the Privacy Suite v4.1.0):
 *
 *  FIXED   — "Still watching?" handling hid AND auto-clicked every confirm
 *            dialog, so Unsubscribe / Delete playlist / Clear history
 *            confirmed themselves, invisibly. Now a once-a-minute activity
 *            pulse prevents the prompt, and only a prompt that opened while
 *            you were idle, paused the video and has no Cancel button is
 *            answered.
 *  FIXED   — Nag removal deleted YouTube's whole <ytd-popup-container> (no
 *            menu or dialog opened again until a reload) and removed the
 *            backdrop of ANY modal (Share, Report...) while restarting a
 *            video you had paused. Now only the anti-adblock / Premium
 *            dialog and its backdrop go.
 *  FIXED   — The settings panel title still said v4.3.0.
 *
 * v4.3.1 — Bug fixes (ported from the Privacy Suite v4.0.0):
 *
 *  FIXED   — MODULE 1 was dead on every page: setupAggresiveUglyLinkPreventer()
 *            read `forceNoReferrer` before its `let` declaration (TDZ
 *            ReferenceError, swallowed by _safeRun), and every mousedown then
 *            threw on `noping`. Declarations now come first.
 *  FIXED   — Shorts redirect built /watch?v=ID?feature=share for any Shorts
 *            URL with a query string. Now parses the URL properly.
 *  FIXED   — Injected before <html> existed (Tampermonkey "instant"
 *            document-start), the script crashed on its first append and
 *            every module was dead. _appendToHead() now queues nodes, the
 *            <html> class toggles wait via _whenRoot(), and waitForElm()
 *            observes `document` instead of a possibly-null root.
 *
 * v4.3.0 — Two-column Google Search + HUD visuals:
 *
 *  NEW     — MODULE 15: Google Search two-column layout
 *            • Renders organic results in 2 columns via CSS Grid on
 *              #rso (inspired by AC-Baidu greasyfork #14178)
 *            • Special blocks (knowledge panel, People Also Ask,
 *              featured snippet, video/image carousels, breadcrumb
 *              cards, endless-scroll dividers, footer) span both
 *              columns via :has() selectors so layout never breaks
 *            • Auto-collapses to 1 column below 1100px viewport
 *            • Right-side knowledge sidebar (#rhs) is hidden so the
 *              two columns get the full width
 *            • Pure CSS — instant on/off via `gc-2col` class on <html>
 *            • Toggle in settings panel under "Region & Search",
 *              default OFF (opt-in)
 *
 *  NEW     — Remaining-Time HUD: size + opacity controls
 *            • Two new settings (hudFontSize, hudOpacity) drive
 *              CSS custom properties --gc-hud-size and
 *              --gc-hud-opacity on a small live-updating <style>
 *              element — saving rewrites a single :root declaration
 *            • Size: 24…96px (clamped responsively to viewport vw)
 *            • Opacity: 0.3…1.0 (also dims the backdrop tint
 *              proportionally so low-opacity stays clean)
 *            • Controls live next to "Remaining Time HUD" toggle
 *              under Playback
 *
 * v4.2.0 — Per-script font sizing + Remaining-Time HUD:
 *
 *  NEW     — Settings panel exposes two size controls under Appearance:
 *              • Latin Font Size  — drives Papyrus body/text
 *              • Arabic Font Size — drives KFGQPC Naskh text on
 *                                   lang="ar" / dir="rtl" containers
 *            Sizes are written to CSS custom properties (--gc-latin-size
 *            and --gc-arabic-size) so saving rewrites a single
 *            declaration instead of the whole stylesheet.
 *  CHANGED — Remaining Time Display is now a fighter-jet / car-dashboard
 *            HUD: fixed-position, centered horizontally, slightly below
 *            vertical center (62%), monospaced, cyan with a soft glow,
 *            pointer-events:none. Hides during ads, on live streams,
 *            and when the video has been paused for >2s. Re-parents into
 *            #movie_player on fullscreenchange so it stays visible in
 *            fullscreen. The legacy in-player ".pyt-remaining-time"
 *            span is retired.
 *
 * v4.1.0 — Bilingual font mode:
 *
 *  CHANGED — Alt+P now toggles a single bilingual mode instead of
 *            Latin-only Papyrus. The two modes are:
 *              1. normal   — site default fonts
 *              2. papyrus  — Papyrus for Latin script
 *                          + KFGQPC Uthman Taha Naskh Regular for Arabic
 *            Implemented via @font-face + unicode-range so a single
 *            font-family declaration routes Arabic codepoints to the
 *            Naskh face and everything else to Papyrus. Falls back
 *            through Amiri / Scheherazade New / Traditional Arabic if
 *            KFGQPC isn't installed locally. No network fetch.
 *
 * v4.0.0 — Renamed to google-custom; merged ideas from FairBlock,
 *          Mute_Ads, Ad-Bypass, Playback Plox, No-Cookies. Direct
 *          successor to "Google Privacy & YouTube Enhancement Suite".
 *
 *  NEW     — MODULE 13: YouTube Playback Resume
 *            • Stores per-videoId currentTime in localStorage (no GM_)
 *            • Saves on timeupdate, throttled to 1.5s minimum interval
 *            • Restores on loadedmetadata; skips if URL has ?t=/start=
 *              or stored position is within last 30s of duration (95%+)
 *            • Prunes oldest entries when cache exceeds 500 videos
 *            • Toggle in settings, default ON
 *  NEW     — MODULE 14: Drive/Gmail/Search URL Unwrap
 *            • Unwraps Google's out-of-domain redirect wrappers in-place:
 *              /url?q=… (Search), drive.google.com/url?q=…,
 *              www.google.com/url?sa=t&url=…, mail.google.com /url?q=…
 *            • Rewrites href on capture-phase mousedown so middle-click,
 *              ctrl-click, and "copy link" all hit the real destination
 *            • Strips ?usp=sharing, ?usp=drive_link, &usg=… tokens from
 *              outbound Drive links to prevent Drive ID leaks
 *  IMPROVED— MODULE 4: ad mute hardened with FairBlock-style class check
 *            (#movie_player.ad-interrupting / .ad-showing) before
 *            saving pre-ad mute state — eliminates the race where the
 *            mute button click happens before YouTube applies the class.
 *            Pre-ad volume is also captured and restored.
 *  IMPROVED— Settings panel splits Privacy & Ad Handling into clearer
 *            sections; v4 toggles for Playback Resume + URL Unwrap.
 *  CHANGED — Settings storage key bumped to '__gcustom_settings_v4__'
 *            (old '__pyt_suite_settings__' values are auto-migrated on
 *            first load — no user re-config needed).
 *  CHANGED — Duplicate-run guard renamed to __GOOGLE_CUSTOM_LOADED__.
 *
 * v3.4.0 — Full Overhaul:
 *
 *  SECURITY — Settings panel refactored to DOM APIs (eliminates innerHTML XSS)
 *  SECURITY — Replaced eval() in age bypass with script element injection
 *  IMPROVED — IIFE wrapper + global 'use strict' for safer scoping
 *  IMPROVED — Shared MutationObserver: 3 observers consolidated into 1
 *  IMPROVED — Mute detection uses YouTube Player API (language-independent)
 *  IMPROVED — Remaining time display: event-driven (~4/sec vs ~60/sec rAF)
 *  IMPROVED — Ad skip selectors updated for latest YouTube DOM changes
 *  IMPROVED — Ad CSS selectors expanded (promoted content, interstitials)
 *  IMPROVED — Endless Google shows error feedback on network failures
 *  IMPROVED — Age bypass proxy: better error handling and status codes
 *  IMPROVED — var → const/let throughout for stricter scoping
 *  FIXED   — Settings shortcut hint now shows both Alt+S and Ctrl+?
 *
 * v3.2.1 — Auto-Fullscreen on Watch Pages:
 *
 *  NEW — Auto-Fullscreen Mode (toggle in settings)
 *    - Automatically enters fullscreen when opening a /watch page
 *    - Uses YouTube's native fullscreen button click (browser-compatible)
 *    - Waits for player readiness before triggering (1.5s + retry)
 *    - Skips if already fullscreen or if video is an ad
 *    - Respects user gesture requirements: first activation may need
 *      a manual click; subsequent SPA navigations work automatically
 *      because the page already has user-gesture context
 *    - Toggle via settings panel or disabled by default
 *
 * v3.2.0 — Settings UX Overhaul:
 *
 *  CHANGED — Settings shortcut: Alt+S → Ctrl+? (Ctrl+Shift+/)
 *    - More intuitive "help/settings" convention
 *    - Less likely to conflict with browser/OS shortcuts
 *    - Works on both Google and YouTube pages
 *
 *  NEW — Floating Gear Button
 *    - Persistent ⚙ button in bottom-right corner
 *    - Hover animation (spin + color change)
 *    - Click to open settings panel (same as Ctrl+?)
 *    - Auto-hides during fullscreen video playback
 *    - Works on all matched pages (Google + YouTube)
 *
 *  IMPROVED — Settings Panel
 *    - Now also accessible from Google Search pages (not just YouTube)
 *    - ESC key closes the panel
 *    - Panel scrolls properly on smaller screens
 *
 * v3.1.0 — (see previous changelog for Modules 9, 10, improved ad mute, etc.)
 */

// ============================================================
// IIFE WRAPPER + DUPLICATE-RUN GUARD
// ============================================================
(() => {
'use strict';

if (window.__GOOGLE_CUSTOM_LOADED__) return;
window.__GOOGLE_CUSTOM_LOADED__ = true;

// ============================================================
// SHARED: Domain Detection (computed once, frozen)
// ============================================================
const ENV = Object.freeze({
    hostname: location.hostname,
    isYouTube: /\.youtube\.com$|\.youtube-nocookie\.com$/.test(location.hostname),
    isGoogleDomain: /\.google\.[a-z.]+$/.test(location.hostname) || location.hostname === 'news.google.com',
    isYouTubeDesktop: location.hostname === 'www.youtube.com',
    isYouTubeMobile: location.hostname === 'm.youtube.com',
    isYouTubeMusic: location.hostname === 'music.youtube.com',
    isGoogleSearch: /^(www\.)?google\.[a-z.]+$/.test(location.hostname),
});

// ============================================================
// SHARED: Settings Store (localStorage-based, no GM_ needed)
// ============================================================
const SETTINGS_KEY = '__gcustom_settings_v4__';
const LEGACY_SETTINGS_KEY = '__pyt_suite_settings__'; // v3 key — auto-migrated once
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
    papyrusLatinSize: 18,    // px — base font-size for Latin text in papyrus mode
    papyrusArabicSize: 22,   // px — base font-size for Arabic text in papyrus mode (defaults larger; Arabic glyphs typically need more height for legibility)
    // --- v4 additions ---
    playbackResume: true,    // Module 13: remember per-video playback position locally
    urlUnwrap: true,         // Module 14: unwrap Google /url?q= and Drive/Gmail wrappers
    googleTwoColumn: false,  // Module 15: render Google Search results in 2 columns
    hudFontSize: 48,         // px — base size for Remaining-Time HUD (clamped responsively)
    hudOpacity: 0.92,        // 0..1 — overlay opacity
});

function _loadSettings() {
    // Try v4 key first; fall back to v3 key once for one-time migration.
    let raw = null;
    try { raw = localStorage.getItem(SETTINGS_KEY); } catch(e) {}
    let migrated = false;
    if (!raw) {
        try {
            const legacy = localStorage.getItem(LEGACY_SETTINGS_KEY);
            if (legacy) { raw = legacy; migrated = true; }
        } catch(e) {}
    }
    try {
        var stored = raw ? JSON.parse(raw) : null;
        if (stored && typeof stored === 'object') {
            var merged = {};
            for (var k in DEFAULT_SETTINGS) merged[k] = DEFAULT_SETTINGS[k];
            for (var k2 in stored) if (k2 in DEFAULT_SETTINGS) merged[k2] = stored[k2];
            // Persist under the new key so v4 owns the data going forward.
            if (migrated) { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(merged)); } catch(e) {} }
            return merged;
        }
    } catch(e) {}
    return Object.assign({}, DEFAULT_SETTINGS);
}
function _saveSettings(s) {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch(e) {}
}

let SUITE_SETTINGS = _loadSettings();

// ============================================================
// SHARED: Utility functions
// ============================================================
const _idle = typeof requestIdleCallback === 'function'
    ? requestIdleCallback
    : function(cb) { setTimeout(cb, 1); };

function _safeRun(label, fn) {
    try { fn(); }
    catch (e) { console.error('[PrivacySuite] ' + label + ' error:', e); }
}

// At @run-at document-start neither <head> nor even <html> is guaranteed to
// exist yet (Tampermonkey "instant" injection lands before the parser has
// created <html>). Appending blindly throws there and kills every module below
// this line, so queue instead and flush the moment a root appears.
// Same fix as the Privacy Suite v4.0.0.
const _pendingHeadNodes = [];
let _headFlushTimer = null;

function _appendToHead(el) {
    const root = document.head || document.documentElement;
    if (root) { root.appendChild(el); return true; }
    if (_pendingHeadNodes.indexOf(el) === -1) _pendingHeadNodes.push(el);
    _flushHeadQueue();
    return false;
}

// Run fn once <html> exists (see _appendToHead for why it may not yet).
function _whenRoot(fn) {
    if (document.documentElement) fn();
    else setTimeout(function() { _whenRoot(fn); }, 10);
}

function _flushHeadQueue() {
    if (_headFlushTimer) return;
    _headFlushTimer = setInterval(function() {
        const root = document.head || document.documentElement;
        if (!root) return;
        while (_pendingHeadNodes.length) root.appendChild(_pendingHeadNodes.shift());
        clearInterval(_headFlushTimer);
        _headFlushTimer = null;
    }, 10);
}

// ============================================================
// SHARED: MutationObserver consolidation
// ============================================================
// Modules 1, 4, and 12 all need childList+subtree on document.body.
// Consolidate into a single observer to reduce overhead.
const _sharedObserverCallbacks = [];
let _sharedObserver = null;

function registerMutationCallback(fn) {
    _sharedObserverCallbacks.push(fn);
    _startSharedObserver();
}

function _startSharedObserver() {
    if (_sharedObserver || !document.body) return;
    _sharedObserver = new MutationObserver(function(mutations) {
        for (let i = 0; i < _sharedObserverCallbacks.length; i++) {
            try { _sharedObserverCallbacks[i](mutations); } catch(e) {}
        }
    });
    _sharedObserver.observe(document.body, { childList: true, subtree: true });
}

// Retry starting the shared observer once body is available
if (document.body) _startSharedObserver();
else document.addEventListener('DOMContentLoaded', _startSharedObserver, { once: true });


// ============================================================
// GLOBAL: Settings Panel + Gear Button (works on ALL pages)
// ============================================================
// This section is hoisted above modules so Ctrl+? works everywhere
// (Google Search, YouTube, etc.) — not gated behind ENV.isYouTube.

let _settingsOverlay = null;
let _gearButton = null;

// --- Global CSS for settings panel + gear button ---
// Injected on ALL matched pages (Google + YouTube)
const _globalStyleEl = document.createElement('style');
_globalStyleEl.id = '__pyt_suite_global_styles';
_globalStyleEl.textContent = `
/* === FLOATING GEAR BUTTON === */
#pyt-gear-btn {
    position: fixed;
    bottom: 24px;
    right: 24px;
    width: 46px;
    height: 46px;
    background: rgba(33, 33, 33, 0.88);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 50%;
    cursor: pointer;
    z-index: 99998;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
    opacity: 0.7;
}
#pyt-gear-btn:hover {
    background: rgba(255, 68, 68, 0.92);
    transform: rotate(90deg) scale(1.08);
    box-shadow: 0 4px 20px rgba(255, 68, 68, 0.4);
    opacity: 1;
}
#pyt-gear-btn svg {
    width: 22px;
    height: 22px;
    fill: #ccc;
    transition: fill 0.2s;
}
#pyt-gear-btn:hover svg {
    fill: #fff;
}
/* Hide gear during fullscreen */
:fullscreen #pyt-gear-btn,
::backdrop #pyt-gear-btn,
.ytp-fullscreen #pyt-gear-btn {
    display: none !important;
}

/* === SETTINGS PANEL OVERLAY === */
#pyt-settings-overlay {
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: rgba(0,0,0,0.6); z-index: 999999; display: none;
    justify-content: center; align-items: center; font-family: 'Roboto', Arial, sans-serif;
}
#pyt-settings-overlay.active { display: flex; }
#pyt-settings-panel {
    background: #212121; color: #eee; border-radius: 12px; padding: 28px 32px;
    min-width: 400px; max-width: 480px; max-height: 85vh; overflow-y: auto;
    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
}
#pyt-settings-panel h2 { margin: 0 0 20px 0; font-size: 18px; color: #ff4444; font-weight: 500; }
.pyt-setting-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #333; }
.pyt-setting-row:last-child { border-bottom: none; }
.pyt-setting-label { font-size: 14px; }
.pyt-setting-desc { font-size: 11px; color: #888; margin-top: 2px; }
.pyt-toggle { position: relative; width: 40px; height: 22px; cursor: pointer; flex-shrink: 0; }
.pyt-toggle input { opacity: 0; width: 0; height: 0; }
.pyt-toggle .slider { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: #555; border-radius: 22px; transition: 0.2s; }
.pyt-toggle .slider::before { content: ""; position: absolute; height: 16px; width: 16px; left: 3px; bottom: 3px; background: #ccc; border-radius: 50%; transition: 0.2s; }
.pyt-toggle input:checked + .slider { background: #ff4444; }
.pyt-toggle input:checked + .slider::before { transform: translateX(18px); background: #fff; }
.pyt-select { background: #333; color: #eee; border: 1px solid #555; border-radius: 4px; padding: 4px 8px; font-size: 13px; outline: none; }
.pyt-input { background: #333; color: #eee; border: 1px solid #555; border-radius: 4px; padding: 4px 8px; font-size: 13px; width: 60px; text-align: center; outline: none; text-transform: uppercase; }
#pyt-settings-close { display: block; margin: 18px auto 0; padding: 8px 28px; background: #ff4444; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; }
#pyt-settings-close:hover { background: #cc3333; }
.pyt-shortcut-hint { text-align: center; font-size: 11px; color: #666; margin-top: 12px; }
.pyt-section-title { font-size: 13px; color: #ff4444; text-transform: uppercase; letter-spacing: 1px; margin: 16px 0 6px 0; padding-top: 8px; border-top: 1px solid #444; }
.pyt-blocklist-textarea { width: 100%; min-height: 80px; max-height: 160px; background: #2a2a2a; color: #ddd; border: 1px solid #555; border-radius: 4px; padding: 8px; font-size: 12px; font-family: 'Consolas', 'Monaco', monospace; resize: vertical; outline: none; box-sizing: border-box; line-height: 1.5; }
.pyt-blocklist-textarea:focus { border-color: #ff4444; }
.pyt-blocklist-textarea::placeholder { color: #666; }
.pyt-preset-row { display: flex; align-items: center; justify-content: space-between; padding: 6px 0; }
.pyt-preset-name { font-size: 13px; color: #ccc; }
.pyt-preset-sites { font-size: 10px; color: #666; margin-top: 2px; }
.pyt-blocklist-count { font-size: 11px; color: #888; margin-top: 4px; }
`;
_appendToHead(_globalStyleEl);

// --- Papyrus + Naskh Font System ---
// Toggled on/off via Alt+P. Two modes:
//   1. normal      — site default fonts
//   2. papyrus     — Papyrus for Latin script + KFGQPC Uthman Taha Naskh
//                    Regular for Arabic script (auto-selected by codepoint)
//
// The Arabic switch is done with @font-face + unicode-range so a single
// font-family declaration transparently uses Papyrus for Latin glyphs
// and Naskh for Arabic glyphs. If KFGQPC Uthman Taha Naskh isn't
// installed locally, src: local() falls back through other Naskh fonts
// before reverting to the system default. No network fetch.
const _papyrusStyleEl = document.createElement('style');
_papyrusStyleEl.id = '__pyt_papyrus_font';
_papyrusStyleEl.textContent = [
    '/* === ARABIC NASKH FACE — KFGQPC Uthman Taha Naskh Regular === */',
    '/* unicode-range covers: Arabic, Arabic Supplement, Arabic Extended-A, */',
    '/* Arabic Presentation Forms-A, Arabic Presentation Forms-B           */',
    '@font-face {',
    '    font-family: "GCustomArabic";',
    '    font-style: normal;',
    '    font-weight: 400;',
    '    font-display: swap;',
    '    src: local("KFGQPC Uthman Taha Naskh Regular"),',
    '         local("KFGQPC Uthman Taha Naskh"),',
    '         local("KFGQPC-UthmanTahaNaskh"),',
    '         local("KFGQPC Uthmanic Script HAFS"),',
    '         local("Amiri"),',
    '         local("Scheherazade New"),',
    '         local("Traditional Arabic");',
    '    unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF;',
    '}',
    '/* Same face, bold/italic synthesized from regular if those weights exist */',
    '@font-face {',
    '    font-family: "GCustomArabic";',
    '    font-style: normal;',
    '    font-weight: 700;',
    '    font-display: swap;',
    '    src: local("KFGQPC Uthman Taha Naskh Bold"),',
    '         local("KFGQPC Uthman Taha Naskh Regular"),',
    '         local("KFGQPC Uthman Taha Naskh"),',
    '         local("Amiri Bold"),',
    '         local("Scheherazade New Bold"),',
    '         local("Traditional Arabic");',
    '    unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF;',
    '}',
    '',
    '/* === PAPYRUS + NASKH MODE === */',
    '/* The font-family stack lists GCustomArabic FIRST: thanks to unicode-range, */',
    '/* it only ever resolves for Arabic codepoints — Latin falls through to     */',
    '/* Papyrus, which is itself the intended Latin face.                        */',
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
    '    font-family: "GCustomArabic", Papyrus, "Papyrus Condensed", fantasy !important;',
    '}',
    '/* Explicit RTL / lang=ar override — some sites force a font-family on .rtl */',
    '/* containers; this guarantees Arabic text always lands on the Naskh face. */',
    'html.pyt-papyrus [lang="ar"], html.pyt-papyrus [lang^="ar-"],',
    'html.pyt-papyrus [dir="rtl"] {',
    '    font-family: "GCustomArabic", "KFGQPC Uthman Taha Naskh Regular",',
    '        "KFGQPC Uthman Taha Naskh", Amiri, "Scheherazade New",',
    '        "Traditional Arabic", serif !important;',
    '}',
    '/* Body size derives from --gc-latin-size; Arabic size is applied via the */',
    '/* :lang/[dir="rtl"] rules below (CSS cannot size by Unicode-range alone). */',
    'html.pyt-papyrus body {',
    '    font-size: var(--gc-latin-size, 18px) !important;',
    '    line-height: 1.6 !important;',
    '}',
    'html.pyt-papyrus .g .VwiC3b,',  // Google search snippet text
    'html.pyt-papyrus .g .IsZvec,',
    'html.pyt-papyrus .g .yXK7lf,',
    'html.pyt-papyrus .g .VwiC3b span,',
    'html.pyt-papyrus [data-sncf] {',
    '    font-size: calc(var(--gc-latin-size, 18px) - 2px) !important;',
    '    line-height: 1.5 !important;',
    '}',
    'html.pyt-papyrus h3,',  // Google search result titles
    'html.pyt-papyrus .LC20lb {',
    '    font-size: calc(var(--gc-latin-size, 18px) + 4px) !important;',
    '}',
    '/* YouTube titles and text */',
    'html.pyt-papyrus #video-title,',
    'html.pyt-papyrus #title,',
    'html.pyt-papyrus yt-formatted-string,',
    'html.pyt-papyrus .ytd-video-renderer,',
    'html.pyt-papyrus .ytd-channel-name,',
    'html.pyt-papyrus #info-strings,',
    'html.pyt-papyrus #description {',
    '    font-family: "GCustomArabic", Papyrus, "Papyrus Condensed", fantasy !important;',
    '    font-size: calc(var(--gc-latin-size, 18px) - 2px) !important;',
    '}',
    '/* Arabic-only size override: applies to elements explicitly tagged with  */',
    '/* lang="ar"/lang^="ar-"/dir="rtl". Mixed inline content can\'t be sized */',
    '/* per-codepoint with pure CSS — the unicode-range face still selects   */',
    '/* the correct Naskh GLYPHS, just at the surrounding element\'s size.    */',
    'html.pyt-papyrus [lang="ar"], html.pyt-papyrus [lang^="ar-"],',
    'html.pyt-papyrus [dir="rtl"] {',
    '    font-size: var(--gc-arabic-size, 22px) !important;',
    '    line-height: 1.7 !important;',
    '}',
    'html.pyt-papyrus [lang="ar"] *, html.pyt-papyrus [lang^="ar-"] *,',
    'html.pyt-papyrus [dir="rtl"] * {',
    '    font-size: inherit !important;',
    '}',
    '/* Keep settings panel readable */',
    '#pyt-settings-panel, #pyt-settings-panel * {',
    '    font-family: "Roboto", Arial, sans-serif !important;',
    '}'
].join('\n');
_appendToHead(_papyrusStyleEl);

// --- Live-updatable size variables ---
// Stored in a separate <style> so saving new sizes from the panel only
// rewrites this one declaration (cheap) instead of the whole stylesheet.
const _papyrusSizeStyleEl = document.createElement('style');
_papyrusSizeStyleEl.id = '__gc_papyrus_sizes';
function applyPapyrusSizes() {
    const lat = parseInt(SUITE_SETTINGS.papyrusLatinSize, 10) || 18;
    const ara = parseInt(SUITE_SETTINGS.papyrusArabicSize, 10) || 22;
    _papyrusSizeStyleEl.textContent =
        ':root { --gc-latin-size: ' + lat + 'px; --gc-arabic-size: ' + ara + 'px; }';
}
applyPapyrusSizes();
_appendToHead(_papyrusSizeStyleEl);

// --- HUD visuals (size + opacity) — same live-update pattern ---
const _hudVisualsStyleEl = document.createElement('style');
_hudVisualsStyleEl.id = '__gc_hud_visuals';
function applyHudVisuals() {
    const size = parseInt(SUITE_SETTINGS.hudFontSize, 10) || 48;
    let op = parseFloat(SUITE_SETTINGS.hudOpacity);
    if (isNaN(op)) op = 0.92;
    op = Math.max(0.1, Math.min(1, op)); // clamp to a sane range
    _hudVisualsStyleEl.textContent =
        ':root { --gc-hud-size: ' + size + 'px; --gc-hud-opacity: ' + op + '; }';
}
applyHudVisuals();
_appendToHead(_hudVisualsStyleEl);

function applyPapyrusFont() {
    _whenRoot(function() { document.documentElement.classList.toggle('pyt-papyrus', !!SUITE_SETTINGS.papyrusFont); });
}

// Apply immediately (before DOM ready — class on <html> is available at document-start)
applyPapyrusFont();

// --- Google Two-Column Layout class toggle (hoisted; CSS injected by Module 15) ---
function applyGoogleTwoColumn() {
    _whenRoot(function() { document.documentElement.classList.toggle('gc-2col', !!SUITE_SETTINGS.googleTwoColumn); });
}
applyGoogleTwoColumn();


function createSettingsPanel() {
    if (_settingsOverlay) return;
    _settingsOverlay = document.createElement('div');
    _settingsOverlay.id = 'pyt-settings-overlay';

    // --- DOM-based panel builder (no innerHTML for user-controlled values) ---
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
        const info = _el('div', null, [
            _el('div', { className: 'pyt-setting-label', textContent: labelText }),
            _el('div', { className: 'pyt-setting-desc', textContent: descText })
        ]);
        row.appendChild(info);
        row.appendChild(control);
        return row;
    }

    function sectionTitle(text) {
        return _el('div', { className: 'pyt-section-title', textContent: text });
    }

    function selectInput(id, options, currentVal, suffix) {
        const sel = _el('select', { className: 'pyt-select', id: id });
        options.forEach(function(v) {
            // Default suffix: 'x' for numbers >= 1 (backward compat for speed/grid)
            // Pass an explicit suffix (e.g. 'px', '') to override.
            const sfx = (typeof suffix === 'string')
                ? suffix
                : (typeof v === 'number' && v >= 1 ? 'x' : '');
            const opt = _el('option', { value: String(v), textContent: v + sfx });
            if (v == currentVal) opt.selected = true;
            sel.appendChild(opt);
        });
        return sel;
    }

    const panel = _el('div', { id: 'pyt-settings-panel' });

    // Header
    panel.appendChild(_el('h2', { textContent: '\u26A1 google-custom v4.3.2' }));

    // --- Region & Search ---
    panel.appendChild(sectionTitle('Region & Search'));

    const regionControl = _el('div', { style: 'display:flex;gap:8px;align-items:center' });
    const regionInput = _el('input', { className: 'pyt-input', id: 'pyt-region', maxlength: '2', placeholder: 'US' });
    regionInput.value = SUITE_SETTINGS.region; // safe: .value never interprets HTML
    regionControl.appendChild(regionInput);
    regionControl.appendChild(toggle('pyt-region-on', SUITE_SETTINGS.regionEnabled));
    panel.appendChild(settingRow('Region Override', 'Force YouTube/Google region (2-letter code, e.g. US, GB, DE)', regionControl));

    panel.appendChild(settingRow('Endless Google Scroll', 'Auto-load next pages on Google Search',
        toggle('pyt-endless', SUITE_SETTINGS.endlessGoogle)));

    panel.appendChild(settingRow('Unwrap Google Redirects', 'Rewrite /url?q= wrappers + strip Drive ?usp= tokens (Search · Drive · Gmail)',
        toggle('gc-unwrap', SUITE_SETTINGS.urlUnwrap)));
    panel.appendChild(settingRow('Two-Column Search Results', 'Render Google Search organic results in 2 columns · special blocks span both · auto-collapse below 1100px',
        toggle('gc-2col', SUITE_SETTINGS.googleTwoColumn)));

    // --- Search Blocklist ---
    panel.appendChild(sectionTitle('Search Blocklist'));

    const blocklistRow = _el('div', { className: 'pyt-setting-row', style: 'flex-direction:column;align-items:stretch;gap:8px' });
    blocklistRow.appendChild(_el('div', null, [
        _el('div', { className: 'pyt-setting-label', textContent: 'Block Sites from Google Results' }),
        _el('div', { className: 'pyt-setting-desc', textContent: 'One domain per line (e.g. facebook.com). Results linking to these domains will be hidden.' })
    ]));
    const blockedTextarea = _el('textarea', { className: 'pyt-blocklist-textarea', id: 'pyt-blocked-sites', placeholder: 'facebook.com\npinterest.com\nquora.com' });
    blockedTextarea.value = SUITE_SETTINGS.blockedSites || ''; // safe: .value never interprets HTML
    blocklistRow.appendChild(blockedTextarea);
    blocklistRow.appendChild(_el('div', { className: 'pyt-blocklist-count', id: 'pyt-blocked-count' }));
    panel.appendChild(blocklistRow);

    const presetRow = settingRow('Preset: Social Media', '', toggle('pyt-preset-social', SUITE_SETTINGS.presetSocialMedia));
    const presetSites = _el('div', { className: 'pyt-preset-sites', textContent: 'facebook.com, instagram.com, youtube.com, tiktok.com, x.com' });
    presetRow.querySelector('.pyt-setting-desc').replaceWith(presetSites);
    panel.appendChild(presetRow);

    // --- Appearance ---
    panel.appendChild(sectionTitle('Appearance'));
    panel.appendChild(settingRow('Papyrus + Naskh Font (Alt+P)', 'Papyrus for Latin · KFGQPC Uthman Taha Naskh Regular for Arabic · bigger readable text',
        toggle('pyt-papyrus', SUITE_SETTINGS.papyrusFont)));
    panel.appendChild(settingRow('Latin Font Size', 'Base size for Papyrus Latin text',
        selectInput('gc-latin-size', [14, 16, 18, 20, 22, 24, 28, 32], SUITE_SETTINGS.papyrusLatinSize, 'px')));
    panel.appendChild(settingRow('Arabic Font Size', 'Base size for KFGQPC Naskh Arabic text — applies to lang="ar" / dir="rtl" containers',
        selectInput('gc-arabic-size', [16, 18, 20, 22, 24, 26, 28, 32, 36], SUITE_SETTINGS.papyrusArabicSize, 'px')));

    // --- Playback ---
    panel.appendChild(sectionTitle('Playback'));
    panel.appendChild(settingRow('Auto Theater Mode', 'Open watch pages in theater mode',
        toggle('pyt-theater', SUITE_SETTINGS.autoTheater), true));
    panel.appendChild(settingRow('Auto Fullscreen', 'Enter fullscreen automatically on watch pages',
        toggle('pyt-fullscreen', SUITE_SETTINGS.autoFullscreen), true));
    panel.appendChild(settingRow('Default Playback Speed', 'Alt+1/2/3/4 for quick presets',
        selectInput('pyt-speed', [1, 1.25, 1.5, 1.75, 2, 3], SUITE_SETTINGS.defaultSpeed), true));
    panel.appendChild(settingRow('Remaining Time HUD', 'Show centered HUD with time left (rate-adjusted)',
        toggle('pyt-remaining', SUITE_SETTINGS.remainingTime), true));
    panel.appendChild(settingRow('HUD Size', 'Base size for the Remaining Time HUD (scales with viewport)',
        selectInput('gc-hud-size', [24, 32, 40, 48, 56, 64, 72, 84, 96], SUITE_SETTINGS.hudFontSize, 'px'), true));
    panel.appendChild(settingRow('HUD Opacity', 'Transparency of the HUD overlay (1.0 = fully opaque)',
        selectInput('gc-hud-opacity', [0.3, 0.5, 0.7, 0.85, 0.92, 1.0], SUITE_SETTINGS.hudOpacity, ''), true));
    panel.appendChild(settingRow('Resume Playback', 'Remember last position per video (local only, no login)',
        toggle('gc-resume', SUITE_SETTINGS.playbackResume), true));

    // --- Focus & Layout ---
    panel.appendChild(sectionTitle('Focus & Layout'));
    panel.appendChild(settingRow('Focus Mode (Alt+F)', 'Hide sidebar, comments, end cards',
        toggle('pyt-focus', SUITE_SETTINGS.focusMode), true));
    panel.appendChild(settingRow('Grid Columns', 'Videos per row on home/subscriptions',
        selectInput('pyt-grid', [3, 4, 5, 6], SUITE_SETTINGS.gridColumns), true));

    // --- Ad Handling ---
    panel.appendChild(sectionTitle('Ad Handling'));
    panel.appendChild(settingRow('Blur Ads', 'Blur video during ad playback',
        toggle('pyt-adblur', SUITE_SETTINGS.adBlur), true));
    panel.appendChild(settingRow('Speed Up Ads (16x)', 'Fast-forward non-skippable ads',
        toggle('pyt-adspeed', SUITE_SETTINGS.adSpeedUp), true));
    panel.appendChild(settingRow('Block Hover Previews', 'Stop auto-playing thumbnails on hover',
        toggle('pyt-hover', SUITE_SETTINGS.hoverPreviewBlock), true));

    // --- Close button + shortcut hint ---
    const closeBtn = _el('button', { id: 'pyt-settings-close', textContent: 'Save & Close' });
    panel.appendChild(closeBtn);
    panel.appendChild(_el('div', { className: 'pyt-shortcut-hint', textContent: 'Alt+S or Ctrl+? = settings \u00B7 Alt+P = papyrus font \u00B7 Alt+F = focus \u00B7 Alt+1\u20114 = speed' }));

    _settingsOverlay.appendChild(panel);
    document.documentElement.appendChild(_settingsOverlay);

    // Close on overlay click
    _settingsOverlay.addEventListener('click', function(e) { if (e.target === _settingsOverlay) saveAndCloseSettings(); });
    closeBtn.addEventListener('click', saveAndCloseSettings);

    // Live blocklist count update
    blockedTextarea.addEventListener('input', _updateBlockedCount);
    const presetSocialToggle = panel.querySelector('#pyt-preset-social');
    if (presetSocialToggle) presetSocialToggle.addEventListener('change', _updateBlockedCount);
    _updateBlockedCount();
}

function saveAndCloseSettings() {
    SUITE_SETTINGS.region = (document.getElementById('pyt-region').value || '').toUpperCase().trim();
    SUITE_SETTINGS.regionEnabled = document.getElementById('pyt-region-on').checked;
    SUITE_SETTINGS.endlessGoogle = document.getElementById('pyt-endless').checked;
    SUITE_SETTINGS.blockedSites = (document.getElementById('pyt-blocked-sites').value || '').trim();
    SUITE_SETTINGS.presetSocialMedia = document.getElementById('pyt-preset-social').checked;
    SUITE_SETTINGS.papyrusFont = document.getElementById('pyt-papyrus').checked;
    var gcLatin = document.getElementById('gc-latin-size');
    if (gcLatin) SUITE_SETTINGS.papyrusLatinSize = parseInt(gcLatin.value, 10) || 18;
    var gcArabic = document.getElementById('gc-arabic-size');
    if (gcArabic) SUITE_SETTINGS.papyrusArabicSize = parseInt(gcArabic.value, 10) || 22;
    SUITE_SETTINGS.autoTheater = document.getElementById('pyt-theater').checked;
    SUITE_SETTINGS.autoFullscreen = document.getElementById('pyt-fullscreen').checked;
    SUITE_SETTINGS.defaultSpeed = parseFloat(document.getElementById('pyt-speed').value) || 1;
    SUITE_SETTINGS.remainingTime = document.getElementById('pyt-remaining').checked;
    SUITE_SETTINGS.focusMode = document.getElementById('pyt-focus').checked;
    SUITE_SETTINGS.gridColumns = parseInt(document.getElementById('pyt-grid').value) || 5;
    SUITE_SETTINGS.adBlur = document.getElementById('pyt-adblur').checked;
    SUITE_SETTINGS.adSpeedUp = document.getElementById('pyt-adspeed').checked;
    SUITE_SETTINGS.hoverPreviewBlock = document.getElementById('pyt-hover').checked;
    // v4 toggles (defensive: tolerate missing elements if a section was hidden)
    var gcUnwrap = document.getElementById('gc-unwrap');
    if (gcUnwrap) SUITE_SETTINGS.urlUnwrap = gcUnwrap.checked;
    var gc2col = document.getElementById('gc-2col');
    if (gc2col) SUITE_SETTINGS.googleTwoColumn = gc2col.checked;
    var gcHudSize = document.getElementById('gc-hud-size');
    if (gcHudSize) SUITE_SETTINGS.hudFontSize = parseInt(gcHudSize.value, 10) || 48;
    var gcHudOpacity = document.getElementById('gc-hud-opacity');
    if (gcHudOpacity) {
        var op = parseFloat(gcHudOpacity.value);
        SUITE_SETTINGS.hudOpacity = isNaN(op) ? 0.92 : op;
    }
    var gcResume = document.getElementById('gc-resume');
    if (gcResume) SUITE_SETTINGS.playbackResume = gcResume.checked;
    _saveSettings(SUITE_SETTINGS);

    // Apply live changes (global)
    applyPapyrusFont();
    if (typeof applyPapyrusSizes === 'function') applyPapyrusSizes();
    if (typeof applyGoogleTwoColumn === 'function') applyGoogleTwoColumn();
    if (typeof applyHudVisuals === 'function') applyHudVisuals();

    // Apply live changes if on YouTube
    if (ENV.isYouTube) {
        if (typeof applyFocusMode === 'function') applyFocusMode();
        if (SUITE_SETTINGS.remainingTime && typeof initRemainingTime === 'function') initRemainingTime();
        else if (!SUITE_SETTINGS.remainingTime && typeof destroyRemainingTime === 'function') destroyRemainingTime();
        // Re-attach playback resume on toggle-on (toggle-off naturally no-ops via the flag check).
        if (SUITE_SETTINGS.playbackResume && typeof _resumeAttach === 'function') _resumeAttach();
    }

    if (_settingsOverlay) _settingsOverlay.classList.remove('active');
}

function toggleSettingsPanel() {
    if (!_settingsOverlay) createSettingsPanel();
    _settingsOverlay.classList.toggle('active');
    // Update blocklist count when panel opens
    if (_settingsOverlay.classList.contains('active')) {
        _updateBlockedCount();
    }
}

function _updateBlockedCount() {
    var el = document.getElementById('pyt-blocked-count');
    if (!el) return;
    var textarea = document.getElementById('pyt-blocked-sites');
    var lines = (textarea ? textarea.value : SUITE_SETTINGS.blockedSites || '').split('\n').filter(function(l) { return l.trim() && l.trim().indexOf('.') !== -1; });
    var presetCount = document.getElementById('pyt-preset-social') && document.getElementById('pyt-preset-social').checked ? 5 : 0;
    // Count from stored settings for presets
    if (!document.getElementById('pyt-preset-social')) presetCount = SUITE_SETTINGS.presetSocialMedia ? 5 : 0;
    var total = lines.length + presetCount;
    el.textContent = total > 0 ? total + ' domain' + (total > 1 ? 's' : '') + ' blocked' : 'No domains blocked';
}

// --- Floating Gear Button ---
// SVG gear icon (Material Design)
const GEAR_SVG = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">'
    + '<path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/>'
    + '</svg>';

function createGearButton() {
    if (ENV.isYouTube) return true; // no gear on YouTube — settings via Alt+S only
    if (document.getElementById('pyt-gear-btn')) return;
    if (!document.body) return false; // signal: body not ready
    _gearButton = document.createElement('div');
    _gearButton.id = 'pyt-gear-btn';
    _gearButton.title = 'Suite Settings (Alt+S)';
    _gearButton.innerHTML = GEAR_SVG;
    _gearButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        toggleSettingsPanel();
    });
    document.body.appendChild(_gearButton);
    return true; // signal: created OK
}

// --- Gear Button: Persistent creation with polling + watchdog ---
// Only on Google pages (not YouTube). Alt+S keyboard shortcut works everywhere.
let _gearPollTimer = ENV.isYouTube ? null : setInterval(function() {
    if (!document.body) return; // body not ready yet, keep polling
    if (document.getElementById('pyt-gear-btn')) {
        clearInterval(_gearPollTimer); // button exists, stop polling
        // But start a slower watchdog to re-create if Google removes it
        setInterval(function() {
            if (!document.getElementById('pyt-gear-btn')) createGearButton();
        }, 5000);
        return;
    }
    if (createGearButton()) clearInterval(_gearPollTimer);
}, 300);

// --- Global Keyboard Handler ---
// Uses CAPTURE phase so our handler fires BEFORE YouTube's own handlers
// which may stopPropagation in bubble phase.
// Supports: Alt+S (primary) + Ctrl+Shift+/ (secondary) + ESC (close)
function handleGlobalKeys(e) {
    // Don't capture when typing in inputs
    var tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable) return;

    // ESC = close settings panel if open
    if (e.key === 'Escape' && _settingsOverlay && _settingsOverlay.classList.contains('active')) {
        e.preventDefault();
        e.stopPropagation();
        saveAndCloseSettings();
        return;
    }

    // Alt+S = Settings panel (primary shortcut — works on all keyboards)
    if (e.altKey && !e.ctrlKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        e.stopPropagation();
        toggleSettingsPanel();
        return;
    }

    // Ctrl+? = Settings panel (secondary — Ctrl+Shift+/ on QWERTY)
    // Check multiple representations for cross-browser/keyboard compatibility:
    //   - e.key === '?' (Chrome + QWERTY when Ctrl+Shift+/ pressed)
    //   - e.shiftKey + e.key === '/' (Firefox may not transform to '?')
    //   - e.shiftKey + e.code === 'Slash' (layout-independent for US/UK)
    if (e.ctrlKey && (e.key === '?' || (e.shiftKey && (e.key === '/' || e.code === 'Slash')))) {
        e.preventDefault();
        e.stopPropagation();
        toggleSettingsPanel();
        return;
    }

    // Alt+P = Toggle Papyrus font (works on all pages)
    if (e.altKey && !e.ctrlKey && (e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
        e.stopPropagation();
        SUITE_SETTINGS.papyrusFont = !SUITE_SETTINGS.papyrusFont;
        _saveSettings(SUITE_SETTINGS);
        applyPapyrusFont();
        return;
    }
}

// Attach with CAPTURE phase — fires before YouTube's handlers
document.addEventListener('keydown', handleGlobalKeys, true);


// ============================================================
// MODULE 7: REGION SETTER (runs early, before page loads)
// ============================================================
_safeRun('Module7:RegionSetter', function() {
    if (!SUITE_SETTINGS.regionEnabled || !SUITE_SETTINGS.region) return;
    var region = SUITE_SETTINGS.region.toUpperCase();
    if (!/^[A-Z]{2}$/.test(region)) return;
    if (!ENV.isGoogleSearch && !ENV.isYouTube) return;
    var url = new URL(location.href);
    if (url.searchParams.get('gl') === region) return;
    if (ENV.isGoogleSearch && location.pathname !== '/search' &&
        !location.pathname.startsWith('/search')) return;
    url.searchParams.set('gl', region);
    var redirectKey = '__pyt_region_set_' + region;
    if (sessionStorage.getItem(redirectKey) === location.pathname) return;
    sessionStorage.setItem(redirectKey, location.pathname);
    location.replace(url.toString());
});


// ============================================================
// MODULE 11: GOOGLE SEARCH URL CLEANER (strip tracking params)
// ============================================================
// Google appends dozens of tracking parameters to search URLs:
//   oq, gs_lcrp, gs_lp, aqs, sourceid, ie, oe, ei, ved, sca_esv,
//   sxsrf, sclient, bih, biw, dpr, uact, gs_ssp, ...
// Only a handful of params are functional. We use a whitelist approach:
// keep what matters, strip everything else, then redirect to clean URL.
// This runs once at page load (before DOM) to avoid a tracking payload.
_safeRun('Module11:SearchURLCleaner', function() {
    if (!ENV.isGoogleSearch) return;
    if (location.pathname !== '/search') return;

    // Functional parameters whitelist — everything else is tracking
    var KEEP_PARAMS = [
        'q',        // the actual search query
        'tbm',      // search type (isch=images, vid=videos, nws=news, shop=shopping)
        'tbs',      // search tools (time range, verbatim, etc.)
        'start',    // pagination offset
        'num',      // results per page
        'hl',       // interface language
        'gl',       // geo-location/region (used by our Region Setter)
        'lr',       // language restrict
        'cr',       // country restrict
        'safe',     // safe search
        'nfpr',     // no auto-correct
        'filter',   // show omitted results
        'udm',      // search mode (14=web only, strips AI overviews)
        'as_sitesearch', // site-specific search
        'as_q',     // advanced search query
        'as_epq',   // exact phrase
        'as_oq',    // any of these words
        'as_eq',    // none of these words
        'as_dt',    // include/exclude
        'as_filetype', // file type
    ];

    var url = new URL(location.href);
    var params = url.searchParams;

    // Nothing to clean if only 'q' is present
    if (params.toString().split('&').length <= 1) return;

    var keepSet = {};
    for (var i = 0; i < KEEP_PARAMS.length; i++) keepSet[KEEP_PARAMS[i]] = true;

    // Collect params to remove
    var toRemove = [];
    params.forEach(function(value, key) {
        if (!keepSet[key]) toRemove.push(key);
    });

    // Only redirect if there's something to strip
    if (toRemove.length === 0) return;

    for (var j = 0; j < toRemove.length; j++) params.delete(toRemove[j]);

    // Prevent infinite redirect loops: only clean once per navigation
    var cleanUrl = url.pathname + '?' + params.toString() + url.hash;
    if (cleanUrl === location.pathname + '?' + location.search.slice(1) + location.hash) return;

    // Use replaceState (no page reload) if DOM is available, else hard redirect
    // replaceState is preferred: it silently cleans the URL bar without a reload
    if (history.replaceState) {
        history.replaceState(null, '', cleanUrl);
    } else {
        location.replace(cleanUrl);
    }
});


// ============================================================
// MODULE 12: GOOGLE SEARCH BLOCKLIST (hide sites from results)
// ============================================================
// Similar to uBlacklist — hides Google search results linking to blocked domains.
// Users add domains in settings (one per line), optionally toggle presets.
// Works on initial page load + dynamically loaded results (Endless Google).
if (ENV.isGoogleSearch) {
_safeRun('Module12:SearchBlocklist', function() {
    if (location.pathname !== '/search') return;

    // Preset definitions
    var PRESETS = {
        socialMedia: ['facebook.com', 'instagram.com', 'youtube.com', 'tiktok.com', 'x.com', 'twitter.com']
    };

    // Build the active blocklist from user settings + enabled presets
    function buildBlocklist() {
        var domains = [];

        // User-defined sites
        var userSites = (SUITE_SETTINGS.blockedSites || '').split('\n');
        for (var i = 0; i < userSites.length; i++) {
            var d = userSites[i].trim().toLowerCase()
                .replace(/^\*?:?\/\/\*?\.?/, '') // strip *://*.
                .replace(/\/\*$/, '')             // strip trailing /*
                .replace(/^www\./, '');            // strip www.
            if (d && d.indexOf('.') !== -1) domains.push(d);
        }

        // Presets
        if (SUITE_SETTINGS.presetSocialMedia) {
            for (var j = 0; j < PRESETS.socialMedia.length; j++) {
                if (domains.indexOf(PRESETS.socialMedia[j]) === -1) domains.push(PRESETS.socialMedia[j]);
            }
        }

        return domains;
    }

    // Check if a URL matches any blocked domain
    function isBlockedUrl(href, blocklist) {
        if (!href) return false;
        try {
            var hostname = new URL(href).hostname.toLowerCase().replace(/^www\./, '');
            for (var i = 0; i < blocklist.length; i++) {
                // Exact match or subdomain match (e.g. "m.facebook.com" matches "facebook.com")
                if (hostname === blocklist[i] || hostname.endsWith('.' + blocklist[i])) return true;
            }
        } catch(e) {}
        return false;
    }

    // Hide a single result element
    function hideResult(el) {
        if (el.dataset.pytBlocked) return; // already processed
        el.dataset.pytBlocked = '1';
        el.style.setProperty('display', 'none', 'important');
    }

    // Scan and hide matching results in a container
    function scanResults(root) {
        var blocklist = buildBlocklist();
        if (blocklist.length === 0) return;

        // --- Strategy 1: Block known result containers ---
        // Google uses different DOM structures across tabs:
        //   Web:    .g, .MjjYud, .tF2Cxc
        //   Videos: video-voyager, .pkG3hd, .ct3b9e, [data-header-feature]
        //   News:   .WlydOe, .SoaBEf, .JJZKK
        //   All:    [data-hveid] is present on most result wrappers
        var RESULT_SELECTORS = '.g, .MjjYud, .tF2Cxc, video-voyager, .pkG3hd, .ct3b9e, .WlydOe, .SoaBEf, .JJZKK, [data-hveid]';

        var resultBlocks = root.querySelectorAll(RESULT_SELECTORS);
        for (var i = 0; i < resultBlocks.length; i++) {
            var block = resultBlocks[i];
            if (block.dataset.pytBlocked) continue;

            var links = block.querySelectorAll('a[href]');
            var matched = false;
            for (var j = 0; j < links.length; j++) {
                var href = links[j].getAttribute('href');
                if (!href || href === '#') continue;

                // Decode Google redirect URLs: /url?q=..., /url?url=...
                if (href.startsWith('/url')) {
                    var m = /[?&](?:q|url)=([^&]+)/.exec(href);
                    if (m) href = decodeURIComponent(m[1]); else continue;
                }
                // Skip internal Google navigation links
                if (href.startsWith('/search') || href.startsWith('/webhp') || href.startsWith('#')) continue;

                if (isBlockedUrl(href, blocklist)) { matched = true; break; }
            }

            if (matched) {
                // Walk up to find the best parent to hide
                var target = findHideTarget(block);
                hideResult(target);
            }
        }

        // --- Strategy 2: Broad sweep for any remaining links ---
        // Catches edge cases: new Google layouts, video carousels, featured snippets
        // We find all <a> linking to blocked domains, then walk up to the nearest
        // result-like container and hide it.
        var allLinks = root.querySelectorAll('a[href]');
        for (var k = 0; k < allLinks.length; k++) {
            var aHref = allLinks[k].getAttribute('href');
            if (!aHref || aHref === '#' || aHref.startsWith('/search') || aHref.startsWith('/webhp')) continue;

            // Decode /url redirects
            if (aHref.startsWith('/url')) {
                var m2 = /[?&](?:q|url)=([^&]+)/.exec(aHref);
                if (m2) aHref = decodeURIComponent(m2[1]); else continue;
            }

            if (!isBlockedUrl(aHref, blocklist)) continue;

            // Walk up from the <a> to find a result container to hide
            var container = allLinks[k].closest('.g, .MjjYud, .tF2Cxc, video-voyager, .pkG3hd, .ct3b9e, .WlydOe, .SoaBEf, .JJZKK, [data-hveid]');
            if (container) {
                hideResult(findHideTarget(container));
            } else {
                // No known container — walk up max 6 levels to find a reasonable block
                var el = allLinks[k].parentElement;
                for (var depth = 0; el && depth < 6; depth++) {
                    // Stop at a structural boundary (something that looks like a result card)
                    if (el.getAttribute('data-hveid') || el.getAttribute('data-ved') ||
                        (el.offsetHeight > 40 && el.offsetWidth > 200 && el.children.length >= 2)) {
                        hideResult(el);
                        break;
                    }
                    el = el.parentElement;
                }
            }
        }
    }

    // Find the outermost result wrapper to hide (avoids leaving empty gaps)
    function findHideTarget(block) {
        var target = block;
        // .MjjYud > .g — hide .MjjYud
        if (block.classList.contains('g') && block.parentElement && block.parentElement.classList.contains('MjjYud')) {
            target = block.parentElement;
        }
        // video-voyager is usually inside a wrapper div
        if (block.tagName === 'VIDEO-VOYAGER' && block.parentElement && block.parentElement.getAttribute('data-hveid')) {
            target = block.parentElement;
        }
        return target;
    }

    // Initial scan when DOM is ready
    function initBlocklist() {
        scanResults(document);
    }

    // Watch for new results (Endless Google, dynamic loading, tab switching)
    // Uses the shared MutationObserver to reduce overhead
    function observeNewResults() {
        let scanTimer = null;
        registerMutationCallback(function() {
            // Debounce: Google often adds many nodes in rapid succession
            if (scanTimer) clearTimeout(scanTimer);
            scanTimer = setTimeout(function() {
                scanTimer = null;
                scanResults(document);
            }, 150);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() { initBlocklist(); observeNewResults(); }, { once: true });
    } else {
        initBlocklist();
        observeNewResults();
    }
}); // END Module 12
} // end if Google Search


// ============================================================
// MODULE 14: DRIVE / GMAIL / SEARCH URL UNWRAP
// ============================================================
// Google wraps every outbound link in a redirector that pings their
// servers before forwarding. This module rewrites those wrappers to
// the real destination on capture-phase mousedown, BEFORE the click
// handler can fire the ping. Result:
//
//   • middle-click, Ctrl/Cmd-click, "copy link" all hit the real URL
//   • no ping → no tracking referer → faster navigation
//   • Drive share-link tokens (?usp=sharing, ?usp=drive_link, &usg=…)
//     are stripped to avoid leaking IDs in copy-paste
//
// Scoped to Google domains only (Search, Drive, Gmail, etc.). Module 1
// (Google Anti-Track) handles inline rwt() handlers; this module is
// complementary and focuses on wrapper-URL rewriting.
if (ENV.isGoogleDomain) {
_safeRun('Module14:UrlUnwrap', function() {
    if (!SUITE_SETTINGS.urlUnwrap) return;

    // Patterns that indicate a Google redirect wrapper. Returns the
    // unwrapped target URL or null if the link isn't a wrapper.
    function unwrapHref(href) {
        if (!href || typeof href !== 'string') return null;
        // Skip obvious non-wrappers and protocol-relative anchors.
        if (href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('mailto:')) return null;

        let url;
        try {
            // Normalize: support both relative ("/url?q=…") and absolute forms.
            url = new URL(href, location.origin);
        } catch(e) { return null; }

        // Only handle google.* hosts (and the current origin if it's google).
        const host = url.hostname.toLowerCase();
        const isGoogleHost = /(^|\.)google\.[a-z.]+$/.test(host) || host === location.hostname;
        if (!isGoogleHost) return null;

        // /url?q=…  /url?url=…  — used by Search, Drive, Gmail, Maps
        if (url.pathname === '/url' || url.pathname.endsWith('/url')) {
            const target = url.searchParams.get('q') || url.searchParams.get('url');
            if (target && /^https?:\/\//i.test(target)) {
                try { return decodeURIComponent(target); } catch(e) { return target; }
            }
        }

        // Drive specific: drive.google.com/uc?export=download&id=… is fine,
        // but drive.google.com/url?q=… is a redirector. Already handled above.

        return null;
    }

    // Strip Drive share-link tokens that leak file/folder IDs to anyone
    // the link is forwarded to. Only operates on drive.google.com URLs.
    function cleanDriveTokens(href) {
        if (!href) return href;
        try {
            const u = new URL(href, location.origin);
            if (!/(^|\.)drive\.google\.[a-z.]+$/.test(u.hostname.toLowerCase())) return href;
            let changed = false;
            ['usp', 'usg', 'authuser', 'pli'].forEach(function(k) {
                if (u.searchParams.has(k)) { u.searchParams.delete(k); changed = true; }
            });
            return changed ? u.toString() : href;
        } catch(e) { return href; }
    }

    function rewriteAnchor(a) {
        if (!a || a.dataset.gcustomUnwrapped === '1') return;
        const original = a.getAttribute('href');
        if (!original) return;
        const unwrapped = unwrapHref(original);
        const target = unwrapped || cleanDriveTokens(original);
        if (target && target !== original) {
            a.setAttribute('href', target);
            a.dataset.gcustomUnwrapped = '1';
        }
    }

    // Capture-phase mousedown: rewrites BEFORE Google's click handlers
    // (which would fire the redirector) get a chance to run.
    function onPointerDown(e) {
        let el = e.target;
        // Walk up to find the anchor (target may be a child img/span).
        for (let depth = 0; el && depth < 5; depth++) {
            if (el.tagName === 'A' && el.href) { rewriteAnchor(el); return; }
            el = el.parentElement;
        }
    }
    document.addEventListener('mousedown', onPointerDown, true);
    document.addEventListener('auxclick', onPointerDown, true);  // middle-click
    document.addEventListener('contextmenu', onPointerDown, true); // "copy link"

    // Periodic sweep — catches programmatically-rewritten links that
    // Google injects after the page loads (Drive sidebar, Gmail thread).
    let sweepTimer = null;
    function sweep() {
        const anchors = document.querySelectorAll('a[href]:not([data-gcustom-unwrapped])');
        for (let i = 0; i < anchors.length; i++) rewriteAnchor(anchors[i]);
    }
    function scheduleSweep() {
        if (sweepTimer) return;
        sweepTimer = setTimeout(function() {
            sweepTimer = null;
            try { sweep(); } catch(e) {}
        }, 300);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', sweep, { once: true });
    } else {
        sweep();
    }
    registerMutationCallback(scheduleSweep);
}); // END Module 14
} // end if Google domain


// ============================================================
// MODULE 15: GOOGLE SEARCH TWO-COLUMN LAYOUT
// ============================================================
// Inspired by AC-Baidu (greasyfork #14178). Renders organic search
// results in two columns via CSS Grid on #rso. Special blocks
// (knowledge panel, People Also Ask, featured snippet, video/image
// carousels, breadcrumb cards, endless-scroll dividers) span both
// columns so they don't break visually.
//
// Pure CSS — toggled by adding/removing `gc-2col` on <html>. Below a
// 1100px viewport the grid collapses to 1 column automatically.
//
// Caveats:
//   • Uses :has() (Chrome 105+, Safari 15.4+, Firefox 121+). Older
//     Firefox falls back to a single-column layout for special
//     blocks — they appear in the left column instead of spanning,
//     which is harmless.
//   • Google occasionally renames result-block class hashes. We
//     match on stable structural selectors (#rso > div, [data-hveid])
//     plus a few known-stable classes for special blocks.
if (ENV.isGoogleSearch && location.pathname === '/search') {
_safeRun('Module15:GoogleTwoColumn', function() {
    const styleEl = document.createElement('style');
    styleEl.id = '__gc_two_column';
    styleEl.textContent = [
        '/* Widen the search container so two columns have room */',
        'html.gc-2col #search,',
        'html.gc-2col #center_col,',
        'html.gc-2col #rcnt {',
        '    max-width: none !important;',
        '    width: calc(100vw - 60px) !important;',
        '}',
        /* The left/right gutters Google uses to keep results centered */
        'html.gc-2col #cnt,',
        'html.gc-2col .GyAeWb {',
        '    max-width: none !important;',
        '}',
        '',
        '/* Two-column grid on the results container */',
        'html.gc-2col #rso {',
        '    display: grid !important;',
        '    grid-template-columns: 1fr 1fr !important;',
        '    column-gap: 24px !important;',
        '    row-gap: 8px !important;',
        '    align-items: start !important;',
        '    max-width: 100% !important;',
        '}',
        '',
        '/* Each result block fills its grid cell */',
        'html.gc-2col #rso > div,',
        'html.gc-2col #rso > .MjjYud,',
        'html.gc-2col #rso > .g {',
        '    max-width: 100% !important;',
        '    width: 100% !important;',
        '    margin: 0 !important;',
        '    box-sizing: border-box !important;',
        '}',
        '',
        '/* Special blocks must span both columns to avoid layout breaks. */',
        '/* :has() selector (well-supported in Chromium/Safari, Firefox 121+).*/',
        'html.gc-2col #rso > div:has(.kp-blk),',                  // knowledge panel
        'html.gc-2col #rso > div:has(.related-question-pair),',   // People Also Ask
        'html.gc-2col #rso > div:has(.ULSxyf),',                  // featured snippet wrapper
        'html.gc-2col #rso > div:has(g-section-with-header),',    // top stories / videos
        'html.gc-2col #rso > div:has(.cUnQKe),',                  // horizontal video carousel
        'html.gc-2col #rso > div:has([data-attrid="kc:/local:one_box"]),', // local map block
        'html.gc-2col #rso > div:has(g-scrolling-carousel),',     // image/video scrolling
        'html.gc-2col #rso > div:has(twitter-card-renderer),',    // tweet card
        'html.gc-2col #rso > div:has(a[aria-label*="Related searches" i]),',
        'html.gc-2col #rso > div:has(.brs_col),',                 // related searches block
        'html.gc-2col #rso > .gc-page-divider,',                  // endless-scroll divider (Module 6)
        'html.gc-2col #rso > .pyt-page-divider,',                 // legacy divider class
        'html.gc-2col #rso > div[data-async-context*="related"] {',
        '    grid-column: 1 / -1 !important;',
        '}',
        '',
        '/* Pagination + footer always span */',
        'html.gc-2col #botstuff,',
        'html.gc-2col #appbar,',
        'html.gc-2col #foot {',
        '    grid-column: 1 / -1 !important;',
        '    max-width: 100% !important;',
        '    width: 100% !important;',
        '}',
        '',
        '/* Reserve a sensible read-width for snippets in narrow columns */',
        'html.gc-2col #rso .VwiC3b,',
        'html.gc-2col #rso .yXK7lf {',
        '    max-width: 100% !important;',
        '}',
        '',
        '/* Right-side knowledge sidebar would visually fight with 2-col;   */',
        '/* push it underneath the results so columns get the full width.  */',
        'html.gc-2col #rhs {',
        '    display: none !important;',
        '}',
        '',
        '/* Responsive collapse: below ~1100px viewport, two cols cramp.   */',
        '@media (max-width: 1100px) {',
        '    html.gc-2col #rso { grid-template-columns: 1fr !important; }',
        '    html.gc-2col #search,',
        '    html.gc-2col #center_col,',
        '    html.gc-2col #rcnt {',
        '        width: auto !important;',
        '    }',
        '}'
    ].join('\n');
    _appendToHead(styleEl);
    // The `gc-2col` class is toggled by applyGoogleTwoColumn() (hoisted at
    // module scope) — both at script start and live from the settings panel.
    applyGoogleTwoColumn();
}); // END Module 15
} // end if Google Search


// ============================================================
// MODULE 1: GOOGLE ANTI-TRACK (Don't Track Me Google v4.30+)
// ============================================================
_safeRun('Module1:GoogleAntiTrack', function() {

document.addEventListener('mousedown', handlePointerPress, true);
document.addEventListener('touchstart', handlePointerPress, { capture: true, passive: true });
document.addEventListener('click', handleClick, true);
let scriptCspNonce;
let needsCspNonce = typeof browser !== 'undefined';
const preferenceObservers = [];

// Must be declared BEFORE setupAggresiveUglyLinkPreventer() runs: it reads
// forceNoReferrer synchronously via getReferrerPolicy(). With `let`, a read
// above the declaration is a TDZ ReferenceError that _safeRun swallows —
// which silently killed this whole module (and made every mousedown throw on
// `noping`). Same fix as the Privacy Suite v4.0.0.
let forceNoReferrer = true;
let noping = true;
let stripAiOverviews = false;

setupAggresiveUglyLinkPreventer();

if (typeof chrome == 'object' && chrome.storage) {
    (chrome.storage.sync || chrome.storage.local).get({
        forceNoReferrer: true, referrerPolicy: 'no-referrer', noping: true, stripAiOverviews: false,
    }, function(items) {
        if (items) {
            if (items.referrerPolicy === '') items.forceNoReferrer = false;
            forceNoReferrer = items.forceNoReferrer; noping = items.noping; stripAiOverviews = items.stripAiOverviews;
            callPreferenceObservers();
        }
    });
    chrome.storage.onChanged.addListener(function(changes) {
        if (changes.forceNoReferrer) forceNoReferrer = changes.forceNoReferrer.newValue;
        if (changes.noping) noping = changes.noping.newValue;
        if (changes.stripAiOverviews) stripAiOverviews = changes.stripAiOverviews.newValue;
        callPreferenceObservers();
    });
}

(function maybeStripAiOverviews() {
    if (!stripAiOverviews || !ENV.isGoogleSearch || location.pathname !== '/search') return;
    var params = new URLSearchParams(location.search);
    if (!params.has('udm')) { params.set('udm', '14'); location.replace(location.pathname + '?' + params.toString() + location.hash); }
})();

function callImmediatelyAndOnPreferenceUpdate(callback) { callback(); preferenceObservers.push(callback); }
function callPreferenceObservers() { for (var i = 0; i < preferenceObservers.length; i++) preferenceObservers[i](); }
function getReferrerPolicy() { return forceNoReferrer ? 'origin' : ''; }
function updateReferrerPolicy(a) { if (a.referrerPolicy === 'no-referrer') return; var rp = getReferrerPolicy(); if (rp) a.referrerPolicy = rp; }

function handlePointerPress(e) {
    var a = e.target; while (a && !a.href) a = a.parentElement; if (!a) return;
    var inlineMousedown = a.getAttribute('onmousedown');
    if (inlineMousedown && /\ba?rwt\(/.test(inlineMousedown)) { a.removeAttribute('onmousedown'); a.removeAttribute('ping'); e.stopImmediatePropagation(); }
    var inlineTouchstart = a.getAttribute('ontouchstart');
    if (inlineTouchstart && /\ba?rwt\(/.test(inlineTouchstart)) a.removeAttribute('ontouchstart');
    var inlineClick = a.getAttribute('onclick');
    if (inlineClick && /\ba?rwt\(/.test(inlineClick)) a.removeAttribute('onclick');
    if (noping) a.removeAttribute('ping');
    var realLink = getRealLinkFromGoogleUrl(a);
    if (realLink) { a.href = realLink; realLink = getRealLinkFromGoogleUrl(a); if (realLink) a.href = realLink; }
    if (a.dataset && a.dataset.ved) a.removeAttribute('data-ved');
    updateReferrerPolicy(a);
    if (e.eventPhase === Event.CAPTURING_PHASE) { var eo = { capture: false, once: true }; a.addEventListener(e.type, handlePointerPress, eo); document.addEventListener(e.type, handlePointerPress, eo); }
}

const safelistDomains = /\.(zoom\.us|teams\.microsoft\.com|teams\.live\.com|webex\.com|gotomeeting\.com|whereby\.com)$/;

function handleClick(e) {
    if (e.button !== 0) return;
    var a = e.target; while (a && !a.href) a = a.parentElement; if (!a) return;
    if (a.dataset && a.dataset.url) { var realLink = getSanitizedIntentUrl(a.dataset.url); if (realLink) a.dataset.url = realLink; }
    if (!location.hostname.startsWith('mail.')) return;
    if (a.origin === location.origin) return;
    if (a.protocol !== 'http:' && a.protocol !== 'https:' && a.protocol !== 'ftp:') return;
    if (safelistDomains.test(a.hostname)) return;
    if (a.target === '_blank') { e.stopPropagation(); updateReferrerPolicy(a); }
}

function decodeGoogleNewsUrl(articleId) {
    try {
        var b64 = articleId.replace(/-/g, '+').replace(/_/g, '/'); while (b64.length % 4) b64 += '=';
        var decoded = atob(b64); var idx = decoded.indexOf('\x68\x74\x74\x70'); if (idx === -1) return;
        var url = ''; for (var i = idx; i < decoded.length; i++) { var code = decoded.charCodeAt(i); if (code < 32 || code > 126) break; url += decoded[i]; }
        if (url.startsWith('http://') || url.startsWith('https://')) return url;
    } catch (e) {}
}

function getRealLinkFromGoogleUrl(a) {
    if (a.protocol !== 'https:' && a.protocol !== 'http:') return;
    var url, hn = a.hostname, pn = a.pathname;
    if ((hn === location.hostname || hn === 'www.google.com') && (pn === '/url' || pn === '/local_url' || pn === '/searchurl/rr.html' || pn === '/linkredirect')) {
        url = /[?&](?:q|url|dest)=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]);
        url = /[?&](?:q|url)=((?:%2[Ff]|\/)[^&]+)/.exec(a.search); if (url) return a.origin + decodeURIComponent(url[1]);
        url = /[#&]url=(https?[:%][^&]+)/.exec(a.hash); if (url) return decodeURIComponent(url[1]);
    }
    if (hn === 'googleweblight.com' && pn === '/fp') { url = /[?&]u=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
    if (hn === 'news.google.com' && (pn.startsWith('/articles/') || pn.startsWith('/read/') || pn.startsWith('/rss/articles/'))) { var parts = pn.split('/'); var articleId = parts[parts.length - 1]; if (articleId) return decodeGoogleNewsUrl(articleId); }
    if ((hn === 'www.youtube.com' || hn === 'youtube.com' || hn === 'm.youtube.com') && pn === '/redirect') { url = /[?&]q=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
    if ((hn === location.hostname || hn === 'www.google.com') && pn === '/imgres') { url = /[?&]imgrefurl=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); url = /[?&]imgurl=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
    if ((hn === location.hostname || hn === 'www.google.com') && pn.startsWith('/amp/s/')) { var ampUrl = pn.substring('/amp/s/'.length); if (ampUrl) return 'https://' + ampUrl + a.search + a.hash; }
    if (hn === 'scholar.google.com' && pn === '/scholar_url') { url = /[?&]url=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
    if (hn === 'translate.google.com' && pn === '/translate') { url = /[?&]u=((?:https?|ftp)[%:][^&]+)/.exec(a.search); if (url) return decodeURIComponent(url[1]); }
}

function getSanitizedIntentUrl(intentUrl) {
    if (!intentUrl.startsWith('intent:')) return;
    var BFU = ';S.browser_fallback_url='; var is = intentUrl.indexOf(BFU); if (is === -1) return;
    is += BFU.length; var ie = intentUrl.indexOf(';', is); ie = ie === -1 ? intentUrl.length : ie;
    var url = decodeURIComponent(intentUrl.substring(is, ie)); var realUrl = getRealLinkFromGoogleUrl(newURL(url)); if (!realUrl) return;
    return intentUrl.substring(0, is) + encodeURIComponent(realUrl) + intentUrl.substring(ie);
}

function setScriptContent(script, code) {
    var pageWindow = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window;
    try { if (pageWindow.trustedTypes && pageWindow.trustedTypes.createPolicy) { var policy = pageWindow.trustedTypes.createPolicy('dont-track-me-google-' + Math.random().toString(36).slice(2), { createScript: function(s) { return s; } }); script.textContent = policy.createScript(code); return; } } catch (e) {}
    script.textContent = code;
}

function setupAggresiveUglyLinkPreventer() {
    var s = document.createElement('script');
    if (getScriptCspNonce()) s.setAttribute('nonce', scriptCspNonce);
    else if (document.readyState !== 'complete' && needsCspNonce) { findScriptCspNonce(setupAggresiveUglyLinkPreventer); return; }
    setScriptContent(s, '(' + function(getRealLinkFromGoogleUrl) {
        var proto = HTMLAnchorElement.prototype;
        var hrefProp = Object.getOwnPropertyDescriptor(proto, 'href');
        var hrefGet = Function.prototype.call.bind(hrefProp.get);
        var hrefSet = Function.prototype.call.bind(hrefProp.set);
        Object.defineProperty(proto, 'href', { configurable: true, enumerable: true, get() { return hrefGet(this); }, set(v) { hrefSet(this, v); try { v = getRealLinkFromGoogleUrl(this); if (v) hrefSet(this, v); } catch (e) {} updateReferrerPolicy(this); }, });
        function replaceAMethod(n, f) { Object.defineProperty(proto, n, { configurable: true, enumerable: false, writable: true, value: f }); }
        var setAttribute = Function.prototype.call.bind(proto.setAttribute);
        replaceAMethod('setAttribute', function(name, value) { if (name === 'href' || name === 'HREF') this.href = value; else setAttribute(this, name, value); });
        var aDispatchEvent = Function.prototype.apply.bind(proto.dispatchEvent);
        replaceAMethod('dispatchEvent', function() { updateReferrerPolicy(this); return aDispatchEvent(this, arguments); });
        var aClick = Function.prototype.apply.bind(proto.click);
        replaceAMethod('click', function() { updateReferrerPolicy(this); return aClick(this, arguments); });
        var rpProp = Object.getOwnPropertyDescriptor(proto, 'referrerPolicy');
        var rpGet = Function.prototype.call.bind(rpProp.get); var rpSet = Function.prototype.call.bind(rpProp.set);
        var currentScript = document.currentScript;
        var getReferrerPolicy = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'referrerPolicy').get.bind(currentScript);
        function updateReferrerPolicy(a) { try { if (rpGet(a) === 'no-referrer') return; var rp = getReferrerPolicy(); if (rp) rpSet(a, rp); } catch (e) {} }
        currentScript.dataset.jsEnabled = 1;
    } + ')(' + getRealLinkFromGoogleUrl + ');');
    callImmediatelyAndOnPreferenceUpdate(function() { s.referrerPolicy = getReferrerPolicy(); });
    _appendToHead(s); s.remove();
    if (!s.dataset.jsEnabled) { cleanLinksWhenJsIsDisabled(); if (!needsCspNonce) { needsCspNonce = true; findScriptCspNonce(function() { if (scriptCspNonce) setupAggresiveUglyLinkPreventer(); }); } }
    else { blockAllTracking(); overwriteWindowOpen(); if (location.hostname === 'docs.google.com') cleanLinksWhenJsIsDisabled(); }
}

function blockAllTracking() {
    var s = document.createElement('script'); if (getScriptCspNonce()) s.setAttribute('nonce', scriptCspNonce);
    setScriptContent(s, '(' + function() {
        var isTrackingUrl = RegExp.prototype.test.bind(/^(?:(?:https?:\/\/[^\/]+)?\/)?(?:gen_204|log)(?:[?#]|$)/);
        var navProto = window.Navigator.prototype; var navProtoSendBeacon = navProto.sendBeacon;
        if (navProtoSendBeacon) { var sendBeacon = Function.prototype.apply.bind(navProtoSendBeacon); var cs = document.currentScript; var getId = Object.getOwnPropertyDescriptor(Element.prototype, 'id').get.bind(cs); navProto.sendBeacon = function(url) { try { if (isTrackingUrl(url) && getId() !== '_dtmg_do_not_touch_ping') return true; } catch(e) { if (isTrackingUrl(url)) return true; } return sendBeacon(this, arguments); }; }
        var originalFetch = window.fetch; if (originalFetch) { window.fetch = function(resource) { try { var url = (resource && typeof resource === 'object' && resource.url) ? resource.url : resource; if (typeof url === 'string' && isTrackingUrl(url)) return Promise.resolve(new Response('', {status: 204})); } catch (e) {} return originalFetch.apply(this, arguments); }; }
        var blockedXHRs = new WeakSet(); var xhrProto = XMLHttpRequest.prototype; var originalOpen = xhrProto.open; var originalSend = xhrProto.send;
        xhrProto.open = function(method, url) { try { if (typeof url === 'string' && isTrackingUrl(url)) blockedXHRs.add(this); else blockedXHRs.delete(this); } catch (e) {} return originalOpen.apply(this, arguments); };
        xhrProto.send = function() { try { if (blockedXHRs.has(this)) { Object.defineProperty(this, 'readyState', { value: 4, configurable: true }); Object.defineProperty(this, 'status', { value: 204, configurable: true }); Object.defineProperty(this, 'responseText', { value: '', configurable: true }); if (typeof this.onreadystatechange === 'function') this.onreadystatechange(); return; } } catch (e) {} return originalSend.apply(this, arguments); };
    } + ')();');
    callImmediatelyAndOnPreferenceUpdate(function() { s.id = noping ? '' : '_dtmg_do_not_touch_ping'; });
    _appendToHead(s); s.remove();
}

function overwriteWindowOpen() {
    var s = document.createElement('script'); if (getScriptCspNonce()) s.setAttribute('nonce', scriptCspNonce);
    setScriptContent(s, '(' + function() {
        var open = window.open;
        window.open = function(url, windowName, windowFeatures) {
            var isBlankUrl = !url || url === "about:blank";
            try { if (!isBlankUrl) { var a = document.createElement('a'); a.href = url; url = a.href; if (a.referrerPolicy && a.origin !== location.origin && !/\.google\.([a-z]+)$/.test(a.hostname) && !/\.(zoom\.us|teams\.microsoft\.com|teams\.live\.com|webex\.com)$/.test(a.hostname) && !/\bopener|noreferrer/.test(windowFeatures)) { windowFeatures = (windowFeatures ? windowFeatures + ',' : '') + 'noreferrer'; } } } catch (e) {}
            var win = open(url, windowName, windowFeatures);
            try { if (isBlankUrl && win) { var doc = win.document; var docWrite = win.Function.prototype.call.bind(doc.write); doc.write = function(markup) { try { markup = fixupDocMarkup(markup); } catch (e) {} return docWrite(this, markup); }; } } catch (e) {}
            return win;
        };
        function fixupDocMarkup(html) { return (html || '' + '').replace(/<meta [^>]*http-equiv=(["']?)refresh\1[^>]*>/i, function(m) { var doc = new DOMParser().parseFromString(m, 'text/html'); var meta = doc.querySelector('meta[http-equiv=refresh]'); return meta && fixupMetaUrl(meta) || m; }); }
        function fixupMetaUrl(meta) { var parts = /^(\d*;\s*url=)(.+)$/i.exec(meta.content); if (!parts) return; var a = document.createElement('a'); a.href = parts[2]; meta.content = parts[1] + a.href; var html = meta.outerHTML; if (a.referrerPolicy) html = '<meta name="referrer" content="no-referrer">' + html; return html; }
    } + ')();');
    _appendToHead(s); s.remove();
}

function cleanSingleLink(a) { var href = a.href && getRealLinkFromGoogleUrl(a); if (href) a.href = href; if (noping) a.removeAttribute('ping'); var onmousedown = a.getAttribute('onmousedown'); if (onmousedown && /\ba?rwt\(/.test(onmousedown)) a.removeAttribute('onmousedown'); if (a.hasAttribute('data-ved')) a.removeAttribute('data-ved'); }

function cleanLinksWhenJsIsDisabled() {
    if (document.readyState == 'complete') { cleanAllLinks(); return; }
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('DOMContentLoaded', function() { document.removeEventListener('mouseover', handleMouseOver); cleanAllLinks(); setupDynamicLinkCleaner(); }, {once: true});
    function cleanAllLinks() { var as = document.querySelectorAll('a[href]'); for (var i = 0; i < as.length; ++i) cleanSingleLink(as[i]); }
    function handleMouseOver(e) { if (e.target.tagName === 'A') cleanSingleLink(e.target); }
}

function setupDynamicLinkCleaner() {
    if (typeof MutationObserver === 'undefined') return;
    if (!ENV.isGoogleSearch && location.hostname !== 'news.google.com') return;
    // Uses the shared MutationObserver to reduce overhead
    let debounceTimer;
    registerMutationCallback(function(mutations) {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function() {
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

function getScriptCspNonce() { var scripts = document.querySelectorAll('script[nonce]'); for (var i = 0; i < scripts.length && !scriptCspNonce; ++i) scriptCspNonce = scripts[i].nonce; return scriptCspNonce; }
function findScriptCspNonce(callback) { var timer; function checkDOM() { if (getScriptCspNonce() || document.readyState === 'complete') { document.removeEventListener('DOMContentLoaded', checkDOM, true); if (timer) clearTimeout(timer); callback(); return; } timer = setTimeout(checkDOM, 50); } document.addEventListener('DOMContentLoaded', checkDOM, true); checkDOM(); }
function newURL(href) { try { return new URL(href); } catch (e) { var a = document.createElement('a'); a.href = href; return a; } }

}); // END MODULE 1


// ============================================================
// MODULE 6: GOOGLE ENDLESS SCROLL
// ============================================================
if (ENV.isGoogleSearch && SUITE_SETTINGS.endlessGoogle) {
_safeRun('Module6:EndlessGoogle', function() {
    if (location.href.indexOf('tbm=isch') !== -1) return;
    if (location.pathname !== '/search') return;
    if (window.top !== window.self) return;

    const loadWindowSize = 1.6;
    const filtersAll = ['#foot', '#bottomads'];
    const filtersCol = filtersAll.concat(['#extrares', '#imagebox_bigimages']);

    const endlessCSS = document.createElement('style');
    endlessCSS.textContent = '.pyt-page-divider{position:relative;display:flex;flex-direction:row-reverse;align-items:center;margin:1.5em 0;color:#808080;font-size:13px}.pyt-page-divider::before{content:"";background-color:#dadce0;height:1px;width:100%;margin:0 1.5em}html[dark] .pyt-page-divider::before{background-color:#3c4043}html[dark] .pyt-page-divider{color:#9aa0a6}.pyt-endless-msg{position:fixed;bottom:12px;left:12px;padding:6px 14px;background:#1a73e8;color:#fff;font-size:12px;border-radius:6px;z-index:99999;display:none;font-family:Arial,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,0.15)}.pyt-endless-msg.shown{display:block}';

    let pageNumber = 1, prevScrollY = 0, nextPageLoading = false, noMoreResults = false, msgEl = null;

    function filterNode(node, filters) { for (var i = 0; i < filters.length; i++) { var child = node.querySelector(filters[i]); if (child && child.parentNode) child.parentNode.removeChild(child); } }

    function requestNextPage() {
        if (noMoreResults) return;
        nextPageLoading = true;
        var nextUrl = new URL(location.href); if (!nextUrl.searchParams.has('q')) return;
        nextUrl.searchParams.set('start', String(pageNumber * 10));
        if (msgEl) msgEl.classList.add('shown');
        fetch(nextUrl.href).then(function(r) { return r.text(); }).then(function(text) {
            var doc = new DOMParser().parseFromString(text, 'text/html');
            var content = doc.querySelector('#center_col') || doc.querySelector('#rcnt');
            if (!content || (!content.querySelector('#rso') && !content.querySelector('.g'))) { noMoreResults = true; nextPageLoading = false; if (msgEl) msgEl.classList.remove('shown'); return; }
            content.id = 'pyt_page_' + pageNumber; filterNode(content, filtersCol); content.style.marginLeft = '0';
            var divider = document.createElement('div'); divider.textContent = 'Page ' + (pageNumber + 1); divider.className = 'pyt-page-divider';
            var container = document.querySelector('#center_col') || document.querySelector('#rcnt');
            if (container) { container.appendChild(divider); container.appendChild(content); }
            pageNumber++; nextPageLoading = false; if (msgEl) msgEl.classList.remove('shown');
        }).catch(function(err) {
            nextPageLoading = false;
            console.warn('[PrivacySuite] Endless scroll error:', err);
            if (msgEl) {
                msgEl.textContent = 'Failed to load next page';
                msgEl.style.background = '#d93025';
                msgEl.classList.add('shown');
                setTimeout(function() {
                    msgEl.classList.remove('shown');
                    msgEl.textContent = 'Loading next page...';
                    msgEl.style.background = '#1a73e8';
                }, 3000);
            }
        });
    }

    function onScroll() {
        var y = window.scrollY; var delta = y - prevScrollY;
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
}); // END Module 6
} // end if Google Search


// ============================================================
// YOUTUBE MODULES: SHARED INFRASTRUCTURE
// ============================================================
if (ENV.isYouTube) {
_safeRun('YouTube:SharedInit', function() {

const gridCols = SUITE_SETTINGS.gridColumns || 5;

const ytStyleEl = document.createElement('style');
ytStyleEl.id = '__privacy_yt_suite_styles';
let ytCSS = '';

// --- Anti-Shorts CSS ---
ytCSS += 'ytm-pivot-bar-item-renderer:has(.pivot-shorts),ytd-mini-guide-entry-renderer[aria-label="Shorts"],a.yt-simple-endpoint.style-scope.ytd-guide-entry-renderer[title="Shorts"],ytd-reel-shelf-renderer.style-scope:is(.ytd-item-section-renderer,.ytd-structured-description-content-renderer),ytd-rich-shelf-renderer[is-shorts],ytm-rich-section-renderer:has(a[href^="/shorts"]),ytm-reel-shelf-renderer:has(a[href^="/shorts"]),grid-shelf-view-model.ytGridShelfViewModelHost:has(a[href^="/shorts"]),[is-short],[is-shorts-grid] ytd-continuation-item-renderer,ytd-video-renderer:has(a[href^="/shorts"]),ytd-reel-item-renderer:has(a[href^="/shorts"]),ytd-rich-item-renderer:has(a[href^="/shorts"]),ytd-grid-video-renderer:has(a[href^="/shorts"]),ytd-compact-video-renderer:has(a[href^="/shorts"]),ytd-search ytd-shelf-renderer:has(a[href^="/shorts"]),ytm-reel-item-renderer:has(a[href^="/shorts"]),ytm-video-with-context-renderer:has(a[href^="/shorts"]),ytm-compact-video-renderer:has(a[href^="/shorts"]),.ytGridShelfViewModelGridShelfItem:has(a[href^="/shorts"]),ytd-browse ytd-item-section-renderer:has(yt-img-shadow#avatar):has(div#title-text):has(ytd-video-renderer):has(a[href^="/shorts"]){display:none!important}';

// --- Ad Blocking CSS ---
ytCSS += '#masthead-ad,ytd-rich-item-renderer.style-scope.ytd-rich-grid-row #content:has(.ytd-display-ad-renderer),.video-ads.ytp-ad-module,tp-yt-paper-dialog:has(yt-mealbar-promo-renderer),yt-mealbar-promo-renderer,ytmusic-mealbar-promo-renderer,ytmusic-statement-banner-renderer,ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ads"],#related #player-ads,#related ytd-ad-slot-renderer,ytd-ad-slot-renderer,ytd-popup-container:has(a[href="/premium"]),ad-slot-renderer,ytm-companion-ad-renderer,#player-ads,#panels>ytd-engagement-panel-section-list-renderer[target-id="engagement-panel-ads"],.ytp-featured-product,ytd-merch-shelf-renderer,.ytp-suggested-action,ytd-in-feed-ad-layout-renderer,ytd-banner-promo-renderer,.ytp-ad-avatar-lockup-card,ytd-promoted-sparkles-web-renderer,ytd-statement-banner-renderer,.ytp-ad-action-interstitial,.ytp-ad-overlay-container,.ytp-ad-image-overlay,ytd-promoted-video-renderer,ytd-brand-video-singleton-renderer{display:none!important}';
ytCSS += '#movie_player.ad-showing video.html5-main-video{filter:blur(40px) opacity(0.3) grayscale(0.8)!important;transition:filter 0.3s ease!important}';
ytCSS += '#movie_player.ad-showing .ytp-ad-text,#movie_player.ad-showing .ytp-ad-preview-container{filter:blur(3px) opacity(0.4)!important}';

// --- Hover Preview Blocker ---
if (SUITE_SETTINGS.hoverPreviewBlock) {
ytCSS += 'body:not([page-type="watch"]) ytd-moving-thumbnail-renderer,body:not([page-type="watch"]) .ytd-moving-thumbnail-renderer,ytd-thumbnail-overlay-loading-preview-renderer,.ytd-thumbnail-overlay-loading-preview-renderer,ytd-video-preview:not(#player-container ytd-video-preview),.ytd-video-preview:not(#player-container .ytd-video-preview),#video-preview-container:not(#player-container #video-preview-container),.video-preview-container:not(#player-container .video-preview-container),ytd-channel-video-player-renderer,#c4-player,ytd-player[context*="CHANNEL_TRAILER"]{display:none!important;visibility:hidden!important;height:0!important;width:0!important;overflow:hidden!important;pointer-events:none!important}';
ytCSS += 'ytd-thumbnail img,.ytd-thumbnail img{transition:none!important;opacity:1!important}';
}

// --- 5-Column Grid ---
ytCSS += 'ytd-browse[page-subtype="home"] ytd-rich-grid-renderer,ytd-browse[page-subtype="subscriptions"] ytd-rich-grid-renderer,ytd-browse[page-subtype="channels"] ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:' + gridCols + '!important;--ytd-rich-grid-posts-per-row:' + gridCols + '!important;--ytd-rich-grid-slim-items-per-row:' + gridCols + '!important;--ytd-rich-grid-game-cards-per-row:' + gridCols + '!important;--ytd-rich-grid-mini-items-per-row:' + gridCols + '!important}';
ytCSS += 'ytd-browse[page-subtype="home"] ytd-rich-grid-row,ytd-browse[page-subtype="home"] #contents.ytd-rich-grid-row,ytd-browse[page-subtype="subscriptions"] ytd-rich-grid-row,ytd-browse[page-subtype="subscriptions"] #contents.ytd-rich-grid-row,ytd-browse[page-subtype="channels"] ytd-rich-grid-row,ytd-browse[page-subtype="channels"] #contents.ytd-rich-grid-row{display:contents!important}';
ytCSS += 'ytd-browse[page-subtype="home"] ytd-rich-item-renderer,ytd-browse[page-subtype="subscriptions"] ytd-rich-item-renderer{margin-right:calc(var(--ytd-rich-grid-item-margin,8px)/2)!important;margin-left:calc(var(--ytd-rich-grid-item-margin,8px)/2)!important}';
ytCSS += 'ytd-browse[page-subtype="home"] ytd-two-column-browse-results-renderer.grid:not(.grid-disabled),ytd-browse[page-subtype="subscriptions"] ytd-two-column-browse-results-renderer.grid:not(.grid-disabled){max-width:100%!important}';
ytCSS += 'ytd-browse[page-subtype="home"] ytd-two-column-browse-results-renderer.grid-5-columns,ytd-browse[page-subtype="home"] ytd-two-column-browse-results-renderer.grid-6-columns,ytd-browse[page-subtype="subscriptions"] ytd-two-column-browse-results-renderer.grid-5-columns,ytd-browse[page-subtype="subscriptions"] ytd-two-column-browse-results-renderer.grid-6-columns{width:100%!important;max-width:100%!important}';
ytCSS += 'ytd-browse[page-subtype="home"] ytd-rich-section-renderer,ytd-browse[page-subtype="subscriptions"] ytd-rich-section-renderer{display:none!important}';
ytCSS += '@media(max-width:1200px){ytd-browse[page-subtype="home"] ytd-rich-grid-renderer,ytd-browse[page-subtype="subscriptions"] ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:3!important}}';
ytCSS += '@media(min-width:1201px) and (max-width:1600px){ytd-browse[page-subtype="home"] ytd-rich-grid-renderer,ytd-browse[page-subtype="subscriptions"] ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:4!important}}';
ytCSS += '@media(min-width:1601px){ytd-browse[page-subtype="home"] ytd-rich-grid-renderer,ytd-browse[page-subtype="subscriptions"] ytd-rich-grid-renderer{--ytd-rich-grid-items-per-row:' + gridCols + '!important}}';

// --- Watch Page Scroll Fix ---
ytCSS += 'ytd-page-manager,#page-manager.ytd-app{overflow-y:auto!important;overflow-x:hidden!important}ytd-app{overflow-y:auto!important}';
ytCSS += 'ytd-watch-flexy,ytd-watch-flexy #columns.ytd-watch-flexy,ytd-watch-flexy #primary.ytd-watch-flexy,ytd-watch-flexy #secondary.ytd-watch-flexy,ytd-watch-flexy #below.ytd-watch-flexy,ytd-watch-flexy #primary-inner.ytd-watch-flexy,ytd-watch-flexy #secondary-inner.ytd-watch-flexy{overflow:visible!important;max-height:none!important}';
ytCSS += 'ytd-watch-grid,ytd-watch-grid #primary.ytd-watch-grid,ytd-watch-grid #secondary.ytd-watch-grid,ytd-watch-grid #below.ytd-watch-grid{overflow:visible!important;max-height:none!important}';
ytCSS += 'ytd-watch-flexy[theater],ytd-watch-flexy[fullscreen]{overflow:visible!important}.ytp-fullscreen-grid{overflow:visible!important}';
ytCSS += 'html[watch-active] body,html body.watch-active{overflow-y:auto!important}ytd-watch-flexy:not([theater]):not([fullscreen]){min-height:0!important}';

// --- Still Watching popup ---
// (Up to 4.3.1 this hid "tp-yt-paper-dialog:has(yt-confirm-dialog-renderer)". That selector matches
// EVERY confirm dialog: Unsubscribe, Delete playlist, Clear history... "Still watching?" is now
// handled in Module 4.)

// --- Focus Mode CSS ---
ytCSS += 'html.pyt-focus-mode ytd-watch-flexy #secondary.ytd-watch-flexy,html.pyt-focus-mode ytd-watch-flexy #related,html.pyt-focus-mode ytd-watch-next-secondary-results-renderer,html.pyt-focus-mode ytd-compact-video-renderer,html.pyt-focus-mode ytd-compact-radio-renderer{display:none!important}';
ytCSS += 'html.pyt-focus-mode #comments,html.pyt-focus-mode ytd-comments#comments{display:none!important}';
ytCSS += 'html.pyt-focus-mode .ytp-ce-element{display:none!important}';
ytCSS += 'html.pyt-focus-mode ytd-watch-flexy #primary.ytd-watch-flexy{max-width:100%!important}';
ytCSS += 'html.pyt-focus-mode .ytp-endscreen-content{display:none!important}';

// --- Remaining Time Display ---
// --- Remaining Time HUD ---
// Fighter-jet / car-dashboard style overlay: centered horizontally,
// just below vertical center. Big monospaced glyphs with cyan glow.
// pointer-events:none so it never intercepts player clicks.
// Size and opacity are driven by --gc-hud-size / --gc-hud-opacity custom
// properties so the settings panel can update them live (see
// applyHudVisuals() below). Defaults inlined so the HUD is sane even before
// settings are applied.
ytCSS += '#pyt-remaining-hud{' +
    'position:fixed!important;' +
    'left:50%!important;' +
    'top:62%!important;' +
    'transform:translate(-50%,-50%)!important;' +
    'pointer-events:none!important;' +
    'z-index:2147483600!important;' + // above the player chrome (2147483647 is the system max)
    'font-family:"JetBrains Mono","Fira Code","Consolas","Menlo","Roboto Mono",ui-monospace,monospace!important;' +
    'font-weight:600!important;' +
    // clamp lower bound so it stays readable on tiny windows; vw scales with width
    'font-size:clamp(20px, calc(var(--gc-hud-size, 48px) * 0.6 + 1.2vw), calc(var(--gc-hud-size, 48px) * 1.4))!important;' +
    'letter-spacing:0.06em!important;' +
    'color:#7CFCFF!important;' +              // HUD cyan
    'text-shadow:' +
        '0 0 6px rgba(124,252,255,0.85),' +
        '0 0 16px rgba(124,252,255,0.55),' +
        '0 0 32px rgba(0,180,255,0.35),' +
        '0 1px 0 rgba(0,0,0,0.6)!important;' + // subtle grounding shadow
    'padding:6px 18px!important;' +
    'border-radius:6px!important;' +
    'background:rgba(0,0,0, calc(var(--gc-hud-opacity, 0.92) * 0.2))!important;' +
    'backdrop-filter:blur(2px)!important;' +
    '-webkit-backdrop-filter:blur(2px)!important;' +
    'opacity:var(--gc-hud-opacity, 0.92)!important;' +
    'transition:opacity 0.18s ease-out!important;' +
    'user-select:none!important;' +
    'white-space:nowrap!important;' +
'}';
// Hide the HUD when the in-page video isn\'t in a "we should show time" state
ytCSS += '#pyt-remaining-hud.pyt-hud-hidden{opacity:0!important}';
// Fullscreen tweak: nudge slightly downward; size still scales from --gc-hud-size
ytCSS += ':fullscreen #pyt-remaining-hud,:-webkit-full-screen #pyt-remaining-hud{top:65%!important;opacity:calc(var(--gc-hud-opacity, 0.92) * 0.92)!important}';
// Keep an invisible marker class for the legacy in-player span (no longer used,
// but defensive in case some other code references it).
ytCSS += '.pyt-remaining-time{display:none!important}';

ytStyleEl.textContent = ytCSS;
_appendToHead(ytStyleEl);

// *** MODULE 3: Shorts Redirect ***
// Parse the URL instead of href.replace('/shorts/','/watch?v='): the string
// replace turned /shorts/ID?feature=share into /watch?v=ID?feature=share —
// an unloadable video id.
function shortsUrlToWatch(href) {
    let url;
    try { url = new URL(href, location.href); } catch (e) { return null; }
    const m = url.pathname.match(/^\/shorts\/([^/?#]+)/);
    if (!m) return null;
    const watch = new URL('/watch', url.origin);
    watch.searchParams.set('v', m[1]);
    // Carry over the only parameters that mean anything on a watch page.
    const t = url.searchParams.get('t');
    if (t) watch.searchParams.set('t', t);
    const list = url.searchParams.get('list');
    if (list) watch.searchParams.set('list', list);
    return watch.href;
}
function redirectShorts() { const target = shortsUrlToWatch(location.href); if (target) location.replace(target); }
redirectShorts();
let _lastHref = location.href;
function onYTNavigate() { if (_lastHref !== location.href) { _lastHref = location.href; redirectShorts(); } }
document.addEventListener('yt-page-data-fetched', onYTNavigate);
document.addEventListener('yt-navigate-finish', onYTNavigate);
window.addEventListener('popstate', onYTNavigate);


// ============================================================
// MODULE 4: Ad Skip + Mute v4 (FairBlock-hardened)
// ============================================================
// Detection: combine .ad-showing on body + `ad-interrupting` on the
// player element + classic ad UI selectors. Pre-ad mute AND volume are
// captured the very first frame the player enters ad state, eliminating
// a v3 race where mute was applied before YouTube tagged the player.
let _cachedPlayerEl = null, _lastAdState = false, _playerMutedBeforeAd = null, _preAdPlaybackRate = 1, _preAdVolume = null;

function _isAdInterruptingPlayer() {
    // FairBlock-style: the player itself flips `ad-interrupting` whenever
    // the inline ad video is being played. This survives DOM moves of
    // .ad-showing and is language/locale-independent.
    const p = document.querySelector('#movie_player') || document.querySelector('.html5-video-player');
    if (!p || !p.className) return false;
    return /\b(ad-interrupting|ad-showing)\b/.test(p.className);
}

function _getPlayerEl() { return document.querySelector('.html5-video-player'); }
function _getMuteBtn() { const p = _getPlayerEl(); return p ? p.querySelector('.ytp-mute-button button') || p.querySelector('.ytp-mute-button') : null; }
function _isMutedViaButton() {
    // Strategy 1: YouTube Player API (language-independent, most reliable)
    const player = document.querySelector('#movie_player');
    if (player && typeof player.isMuted === 'function') {
        return player.isMuted();
    }
    // Strategy 2: Video element muted property
    const vid = document.querySelector('video.html5-main-video');
    if (vid) return vid.muted;
    // Strategy 3: Fallback to aria-label with expanded language support
    const btn = _getMuteBtn();
    if (!btn) return null;
    const label = btn.getAttribute('aria-label') || btn.getAttribute('title') || '';
    // Covers: English, German, French, Italian, Spanish, Portuguese, Dutch, Swedish,
    // Russian, Korean, Japanese, Chinese, Turkish, Polish, Arabic, Hindi
    return /unmute|einschalten|aufheben|activer le son|r\u00e9activer|attiva audio|activar sonido|ativar som|dempen opheffen|ljud p\u00e5|\u0432\u043a\u043b\u044e\u0447\u0438\u0442\u044c \u0437\u0432\u0443\u043a|\uC74C\uC18C\uAC70 \uD574\uC81C|\u30DF\u30E5\u30FC\u30C8\u89E3\u9664|\u53D6\u6D88\u9759\u97F3|sesi a\u00e7|sesi kapat/i.test(label);
}
function _clickMute() { if (_isMutedViaButton() === false) { const btn = _getMuteBtn(); if (btn) btn.click(); } }
function _clickUnmute() { if (_isMutedViaButton() === true) { const btn = _getMuteBtn(); if (btn) btn.click(); } }

function skipVideoAd() {
    if (location.pathname.startsWith('/shorts/')) return;
    var adShowing = document.querySelector('.ad-showing');
    var pieCountdown = !adShowing ? document.querySelector('.ytp-ad-timed-pie-countdown-container') : null;
    var surveyQuestions = (!adShowing && !pieCountdown) ? document.querySelector('.ytp-ad-survey-questions') : null;
    // FairBlock-style class probe — covers cases where .ad-showing isn't yet present
    // but the player is already running ad video.
    var adInterrupting = (!adShowing && !pieCountdown && !surveyQuestions) ? _isAdInterruptingPlayer() : false;
    var isInAd = !!(adShowing || pieCountdown || surveyQuestions || adInterrupting);
    var adVideo = document.querySelector('#movie_player video.html5-main-video, #ytd-player video.html5-main-video, #song-video video.html5-main-video');

    if (!isInAd) {
        if (_lastAdState && adVideo) {
            if (_playerMutedBeforeAd === false) _clickUnmute();
            if (adVideo.playbackRate !== _preAdPlaybackRate) adVideo.playbackRate = _preAdPlaybackRate;
            // Restore volume only if we actually changed it (we set volume=0 during ads).
            if (_preAdVolume !== null && adVideo.volume !== _preAdVolume) {
                try { adVideo.volume = _preAdVolume; } catch(e) {}
            }
            _playerMutedBeforeAd = null; _preAdVolume = null;
        }
        _lastAdState = false; return;
    }

    if (!_lastAdState && adVideo) {
        if (_playerMutedBeforeAd === null) {
            _playerMutedBeforeAd = _isMutedViaButton();
            if (_playerMutedBeforeAd === null) _playerMutedBeforeAd = adVideo.muted;
            _preAdPlaybackRate = adVideo.playbackRate;
            _preAdVolume = adVideo.volume;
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
        if (!_lastAdState) { try { if (!_cachedPlayerEl) _cachedPlayerEl = document.querySelector('#ytd-player'); var player = (ENV.isYouTubeMobile || ENV.isYouTubeMusic) ? document.querySelector('#movie_player') : (_cachedPlayerEl && _cachedPlayerEl.getPlayer ? _cachedPlayerEl.getPlayer() : null); if (player && !ENV.isYouTubeMusic) { var vd = player.getVideoData(); var start = Math.floor(player.getCurrentTime()); if (_cachedPlayerEl && _cachedPlayerEl.loadVideoWithPlayerVars) _cachedPlayerEl.loadVideoWithPlayerVars({ videoId: vd.video_id, start: start }); else if (_cachedPlayerEl && _cachedPlayerEl.loadVideoByPlayerVars) _cachedPlayerEl.loadVideoByPlayerVars({ videoId: vd.video_id, start: start }); } } catch(e) {} }
    } else { if (adVideo && adVideo.duration) adVideo.currentTime = adVideo.duration; }
    _lastAdState = true;
}

// ---------- Anti-adblock / Premium nag dialogs ----------
// (Ported from the Privacy Suite 4.1.0.) Remove that dialog and the dimming backdrop it opened,
// nothing else. Up to 4.3.1 this removed the whole <ytd-popup-container> (it hosts every menu and
// dialog; none opened again until a reload) and deleted the backdrop of ANY modal (Share,
// Report...), restarting a video the user had paused.
const NAG_INSIDE = 'ytd-enforcement-message-view-model, .ytd-enforcement-message-view-model, a[href="/premium"]';
let _nagBackdropUntil = 0;
function _visible(el) { return !!(el && el.isConnected && (el.offsetWidth || el.offsetHeight || el.getClientRects().length)); }
function _mainVideo() { return document.querySelector('#movie_player video.html5-main-video') || document.querySelector('video.html5-main-video'); }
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
        const v = _mainVideo();
        if (v && v.paused) { try { const pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} }
    }
    return true;
}

// ---------- "Still watching?" (YouTube) / "Are you there?" (YouTube Music) ----------
// Up to 4.3.1 every <yt-confirm-dialog-renderer> was hidden and its confirm button clicked on every
// tick, so clicking "Unsubscribe" or "Delete playlist" confirmed itself, invisibly.
// 1) Prevention (youtube-classic): the prompt comes after a long stretch without input. A key-up
//    of an unbound key (keyCode 143) once a minute keeps YouTube's activity timer fresh.
// 2) Fallback (idea: YouTube NonStop): answer a prompt only if it opened while you were idle,
//    has no Cancel button, sits on a watch page and paused the video. A dialog you opened
//    yourself follows your click by milliseconds, and real questions always offer Cancel.
let _lastUserInput = Date.now();
['mousedown', 'pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (t) {
    document.addEventListener(t, function (e) { if (e.isTrusted) _lastUserInput = Date.now(); }, { capture: true, passive: true });
});
setInterval(function () {
    try { document.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, cancelable: true, keyCode: 143, which: 143 })); } catch (e) {}
}, 60000);

const STILL_WATCHING_IDLE_MS = 5000;
const _SW_SEL = 'yt-confirm-dialog-renderer, ytmusic-you-there-renderer';
const _swState = new WeakMap();                     // renderer -> { idle, done } for its current opening
function _swJudge() { return { idle: Date.now() - _lastUserInput >= STILL_WATCHING_IDLE_MS, done: false }; }
document.addEventListener('yt-popup-opened', function (e) {
    // YouTube fires this on the popup's renderer; look inside in case it comes from the wrapper.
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
        const video = _mainVideo();
        if (!video || !video.paused) continue;
        const yes = r.querySelector('#confirm-button button, #confirm-button a, button');
        if (!yes) continue;
        st.done = true;
        try { yes.click(); } catch (e) {}
        try { const pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
    }
}

function removeReelAds() { var parent = document.querySelector('ytd-reel-video-renderer'); if (parent && parent.querySelector('.ytd-ad-slot-renderer')) parent.remove(); }

let _adCheckInterval = null, _adIdleTicks = 0;
function adCheckTick() {
    try { skipVideoAd(); } catch(e) {} try { removeNagDialogs(); } catch(e) {} try { handleStillWatching(); } catch(e) {}
    if (_lastAdState) _adIdleTicks = 0; else _adIdleTicks++;
    var nextInterval = _adIdleTicks < 20 ? 500 : (_adIdleTicks < 60 ? 1000 : 2000);
    clearTimeout(_adCheckInterval); _adCheckInterval = setTimeout(adCheckTick, nextInterval);
}

const _DIALOG_SEL = 'tp-yt-paper-dialog, yt-confirm-dialog-renderer, ytd-enforcement-message-view-model, .ytd-enforcement-message-view-model, ytmusic-you-there-renderer';
function initUnifiedYTObserver() {
    // Uses the shared MutationObserver to reduce overhead. Only look when a dialog-ish node
    // arrived. (Up to 4.3.1 every added backdrop was removed and the video restarted, which broke
    // Share / Report and resumed videos the user had paused.)
    registerMutationCallback(function(mutations) {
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
    });
}

// --- Scroll Fix ---
const SCROLL_CONTAINERS = ['ytd-page-manager', '#page-manager.ytd-app'];
const CONTENT_WRAPPERS = ['ytd-watch-flexy', 'ytd-watch-grid', 'ytd-watch-flexy #columns', 'ytd-watch-flexy #primary', 'ytd-watch-flexy #secondary', 'ytd-watch-flexy #below', 'ytd-watch-flexy #primary-inner', 'ytd-watch-flexy #secondary-inner', 'ytd-watch-grid #primary', 'ytd-watch-grid #secondary', 'ytd-watch-grid #below'];

function enforceScrollOnElement(el, isContainer) {
    if (!el || !el.style) return;
    if (isContainer) { var oy = el.style.getPropertyValue('overflow-y'), o = el.style.getPropertyValue('overflow'); if (oy === 'hidden' || oy === 'clip') el.style.setProperty('overflow-y', 'auto', 'important'); if (o === 'hidden' || o === 'clip') { el.style.setProperty('overflow-y', 'auto', 'important'); el.style.setProperty('overflow-x', 'hidden', 'important'); } }
    else { if (el.style.getPropertyValue('overflow') === 'hidden' || el.style.getPropertyValue('overflow') === 'clip') el.style.setProperty('overflow', 'visible', 'important'); if (el.style.getPropertyValue('overflow-y') === 'hidden' || el.style.getPropertyValue('overflow-y') === 'clip') el.style.setProperty('overflow-y', 'visible', 'important'); var mh = el.style.getPropertyValue('max-height'); if (mh && mh !== 'none' && mh !== '') el.style.setProperty('max-height', 'none', 'important'); }
}

function fixWatchPageScroll() {
    if (location.pathname !== '/watch') return;
    var i, el;
    for (i = 0; i < SCROLL_CONTAINERS.length; i++) { el = document.querySelector(SCROLL_CONTAINERS[i]); enforceScrollOnElement(el, true); }
    for (i = 0; i < CONTENT_WRAPPERS.length; i++) { el = document.querySelector(CONTENT_WRAPPERS[i]); enforceScrollOnElement(el, false); }
}

let _scrollObserver = null;
const _observedElements = new WeakSet();
function observeScrollElements() {
    if (!document.body) return;
    if (!_scrollObserver) { _scrollObserver = new MutationObserver(function(mutations) { for (var i = 0; i < mutations.length; i++) { if (mutations[i].attributeName !== 'style') continue; var el = mutations[i].target; var isC = (el.tagName && el.tagName.toLowerCase() === 'ytd-page-manager') || (el.id === 'page-manager' && el.classList.contains('ytd-app')); enforceScrollOnElement(el, isC); } }); }
    var allSel = SCROLL_CONTAINERS.concat(CONTENT_WRAPPERS);
    for (var i = 0; i < allSel.length; i++) { var el = document.querySelector(allSel[i]); if (el && !_observedElements.has(el)) { _scrollObserver.observe(el, { attributes: true, attributeFilter: ['style'] }); _observedElements.add(el); } }
}

// --- MODULE 8: Productivity Tools ---
let _speedApplied = false;
function applyDefaultSpeed() {
    if (_speedApplied) return; if (location.pathname !== '/watch') return;
    var vid = document.querySelector('video.html5-main-video'); if (!vid) return;
    var ts = SUITE_SETTINGS.defaultSpeed || 1.0;
    if (ts !== 1.0 && vid.readyState >= 1 && !document.querySelector('.ad-showing')) { vid.playbackRate = ts; _speedApplied = true; }
}

function applyAutoTheater() {
    if (!SUITE_SETTINGS.autoTheater || location.pathname !== '/watch') return;
    var wf = document.querySelector('ytd-watch-flexy');
    if (wf && !wf.hasAttribute('theater') && !wf.hasAttribute('fullscreen')) { var btn = document.querySelector('.ytp-size-button'); if (btn) btn.click(); }
}

// --- Auto Fullscreen ---
// YouTube's player handles the 'f' key to toggle fullscreen. Dispatching a
// synthetic KeyboardEvent to the player element triggers this handler, which
// bypasses the user-gesture requirement because it goes through YouTube's own
// code path (same as a real keyboard press).
// Fallback chain: 'f' key dispatch → button .click() → requestFullscreen API
let _fullscreenApplied = false;
let _fullscreenRetryTimer = null;
let _fullscreenRetryCount = 0;
const _FULLSCREEN_MAX_RETRIES = 8;

function applyAutoFullscreen() {
    if (!SUITE_SETTINGS.autoFullscreen || location.pathname !== '/watch') return;
    if (_fullscreenApplied) return;

    // Don't enter fullscreen during ads
    if (document.querySelector('.ad-showing')) return;

    // Already in fullscreen
    if (document.fullscreenElement || document.webkitFullscreenElement) {
        _fullscreenApplied = true;
        return;
    }

    var player = document.querySelector('#movie_player');
    if (!player) {
        _scheduleFullscreenRetry();
        return;
    }

    // Check if video has loaded enough
    var vid = player.querySelector('video.html5-main-video');
    if (!vid || vid.readyState < 1) {
        _scheduleFullscreenRetry();
        return;
    }

    // Strategy 1: Dispatch 'f' key to the player (triggers YouTube's native handler)
    try {
        var fEvent = new KeyboardEvent('keydown', {
            key: 'f', code: 'KeyF', keyCode: 70, which: 70,
            bubbles: true, cancelable: true
        });
        player.dispatchEvent(fEvent);
    } catch(e) {}

    // Check if it worked after a tick
    setTimeout(function() {
        if (document.fullscreenElement || document.webkitFullscreenElement) {
            _fullscreenApplied = true;
            return;
        }

        // Strategy 2: Click the native fullscreen button
        var fsBtn = player.querySelector('.ytp-fullscreen-button');
        if (fsBtn) {
            try { fsBtn.click(); } catch(e) {}
        }

        // Strategy 3 (after another tick): Try the raw Fullscreen API
        setTimeout(function() {
            if (document.fullscreenElement || document.webkitFullscreenElement) {
                _fullscreenApplied = true;
                return;
            }
            try {
                if (player.requestFullscreen) player.requestFullscreen().catch(function(){});
                else if (player.webkitRequestFullscreen) player.webkitRequestFullscreen();
            } catch(e) {}

            // Final check
            setTimeout(function() {
                if (document.fullscreenElement || document.webkitFullscreenElement) {
                    _fullscreenApplied = true;
                } else if (_fullscreenRetryCount < _FULLSCREEN_MAX_RETRIES) {
                    // Maybe player wasn't fully ready — retry
                    _scheduleFullscreenRetry();
                }
            }, 200);
        }, 200);
    }, 200);
}

function _scheduleFullscreenRetry() {
    if (_fullscreenRetryTimer || _fullscreenRetryCount >= _FULLSCREEN_MAX_RETRIES) return;
    _fullscreenRetryCount++;
    _fullscreenRetryTimer = setTimeout(function() {
        _fullscreenRetryTimer = null;
        applyAutoFullscreen();
    }, 800);
}

// --- MODULE 9: Remaining Time HUD ---
// Renders a fighter-jet / car-dashboard style overlay (cyan, glowing,
// monospaced) centered horizontally and just below vertical center. The
// HUD lives in the top-level document so it survives YouTube SPA
// navigation; we only attach/detach video-event listeners on navigate.
//
// Update cadence: timeupdate (~4Hz during playback) + ratechange + 1Hz
// fallback interval. Hidden during ads, on live streams, and when the
// video is paused for >2s (so it never lingers stale-on-screen).
let _remainingTimeEl = null;          // the HUD <div>
let _remainingTimeAttached = null;    // <video> we have listeners on
let _remainingTimeInterval = null;
let _remainingPausedSince = 0;        // ms timestamp; 0 = not paused

function _hudPreferredParent() {
    // In fullscreen mode the browser only renders the fullscreen subtree, so
    // a body-level fixed-position HUD becomes invisible. Re-parent into the
    // fullscreen element (typically #movie_player on YouTube) when active.
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) return fsEl;
    return document.body || document.documentElement;
}

function _ensureRemainingHud() {
    let el = _remainingTimeEl;
    if (!el || !el.isConnected) {
        el = document.getElementById('pyt-remaining-hud');
    }
    if (!el) {
        el = document.createElement('div');
        el.id = 'pyt-remaining-hud';
        el.classList.add('pyt-hud-hidden');
    }
    const want = _hudPreferredParent();
    if (el.parentNode !== want) want.appendChild(el);
    _remainingTimeEl = el;
    return el;
}

function _onFullscreenChange() {
    // Re-attach the HUD to whichever parent is currently appropriate, then
    // re-render so it shows immediately on enter/exit.
    if (_remainingTimeEl) {
        const want = _hudPreferredParent();
        if (_remainingTimeEl.parentNode !== want) want.appendChild(_remainingTimeEl);
    }
    updateRemainingTime();
}
document.addEventListener('fullscreenchange', _onFullscreenChange);
document.addEventListener('webkitfullscreenchange', _onFullscreenChange);

function _onRemainingPlay()  { _remainingPausedSince = 0; updateRemainingTime(); }
function _onRemainingPause() { _remainingPausedSince = Date.now(); updateRemainingTime(); }

function initRemainingTime() {
    if (!SUITE_SETTINGS.remainingTime) { destroyRemainingTime(); return; }
    _ensureRemainingHud();
    const vid = document.querySelector('video.html5-main-video');
    if (vid && _remainingTimeAttached !== vid) {
        // Detach from previous video element if SPA replaced it.
        if (_remainingTimeAttached) {
            try {
                _remainingTimeAttached.removeEventListener('timeupdate', updateRemainingTime);
                _remainingTimeAttached.removeEventListener('ratechange', updateRemainingTime);
                _remainingTimeAttached.removeEventListener('play',  _onRemainingPlay);
                _remainingTimeAttached.removeEventListener('pause', _onRemainingPause);
            } catch(e) {}
        }
        vid.addEventListener('timeupdate', updateRemainingTime);
        vid.addEventListener('ratechange', updateRemainingTime);
        vid.addEventListener('play',  _onRemainingPlay);
        vid.addEventListener('pause', _onRemainingPause);
        _remainingTimeAttached = vid;
        _remainingPausedSince = vid.paused ? Date.now() : 0;
    }
    if (!_remainingTimeInterval) _remainingTimeInterval = setInterval(updateRemainingTime, 1000);
    updateRemainingTime();
}

function updateRemainingTime() {
    const el = _remainingTimeEl;
    if (!el) return;
    const vid = document.querySelector('video.html5-main-video');
    function hide() {
        el.classList.add('pyt-hud-hidden');
        el.textContent = '';
    }
    if (location.pathname !== '/watch')                              return hide();
    if (!vid || !vid.duration || isNaN(vid.duration))                return hide();
    if (document.querySelector('.ad-showing'))                       return hide();
    const td = document.querySelector('.ytp-time-display');
    if (td && td.classList.contains('ytp-live'))                     return hide();
    // Hide if paused for more than 2s (likely user is reading something on-screen)
    if (vid.paused && _remainingPausedSince && (Date.now() - _remainingPausedSince) > 2000) {
        return hide();
    }
    const remaining = Math.max(0, (vid.duration - vid.currentTime) / (vid.playbackRate || 1));
    if (remaining < 1) return hide();
    const h = Math.floor(remaining / 3600);
    const m = Math.floor((remaining % 3600) / 60);
    const s = Math.floor(remaining % 60);
    const text = '-' + (h > 0 ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s;
    if (el.textContent !== text) el.textContent = text;
    el.classList.remove('pyt-hud-hidden');
}

function destroyRemainingTime() {
    if (_remainingTimeAttached) {
        try {
            _remainingTimeAttached.removeEventListener('timeupdate', updateRemainingTime);
            _remainingTimeAttached.removeEventListener('ratechange', updateRemainingTime);
            _remainingTimeAttached.removeEventListener('play',  _onRemainingPlay);
            _remainingTimeAttached.removeEventListener('pause', _onRemainingPause);
        } catch(e) {}
        _remainingTimeAttached = null;
    }
    if (_remainingTimeInterval) { clearInterval(_remainingTimeInterval); _remainingTimeInterval = null; }
    if (_remainingTimeEl) {
        _remainingTimeEl.classList.add('pyt-hud-hidden');
        _remainingTimeEl.textContent = '';
        // Keep the node (cheap) so re-init is a no-op; remove only if
        // remainingTime feature is permanently disabled in settings.
        if (!SUITE_SETTINGS.remainingTime && _remainingTimeEl.parentNode) {
            _remainingTimeEl.parentNode.removeChild(_remainingTimeEl);
            _remainingTimeEl = null;
        }
    }
}

// --- MODULE 10: Focus Mode ---
function applyFocusMode() {
    _whenRoot(function() { document.documentElement.classList.toggle('pyt-focus-mode', !!SUITE_SETTINGS.focusMode); });
}

// --- YouTube-specific keyboard shortcuts ---
const SPEED_MAP = { '1': 1, '2': 1.5, '3': 2, '4': 3 };
function handleYTKeys(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;

    // Alt+F = Toggle Focus Mode
    if (e.altKey && (e.key === 'f' || e.key === 'F')) {
        e.preventDefault();
        SUITE_SETTINGS.focusMode = !SUITE_SETTINGS.focusMode;
        _saveSettings(SUITE_SETTINGS);
        applyFocusMode();
        return;
    }

    // Alt+1-4 = Speed presets (watch pages only)
    if (e.altKey && SPEED_MAP[e.key] && location.pathname === '/watch') {
        e.preventDefault();
        var vid = document.querySelector('video.html5-main-video');
        if (vid) { vid.playbackRate = SPEED_MAP[e.key]; SUITE_SETTINGS.defaultSpeed = SPEED_MAP[e.key]; _saveSettings(SUITE_SETTINGS); }
    }
}


// ============================================================
// MODULE 13: YouTube Playback Resume (Plox-style, local-only)
// ============================================================
// Stores per-video playback position in localStorage so navigating
// away and back resumes near where you stopped. No login required, no
// network calls, no telemetry — purely a local index.
//
// Save:    on `timeupdate`, throttled to MIN_SAVE_INTERVAL ms.
// Restore: on `loadedmetadata`, exactly once per navigation, only if:
//          - URL has no t=, start=, or time_continue= override
//          - stored position > MIN_RESUME seconds (don't restore from 0)
//          - stored position < (duration - END_GUARD) (don't restore from end)
// Cap:     RESUME_MAX_VIDEOS oldest entries pruned when exceeded.
const RESUME_KEY        = '__gcustom_resume__';
const RESUME_MIN_SAVE   = 1500;  // ms between writes
const RESUME_MIN_TIME   = 5;     // s — below this we don't bother saving/restoring
const RESUME_END_GUARD  = 30;    // s before duration end — don't restore (counts as "watched")
const RESUME_MAX_VIDEOS = 500;

let _resumeData = null;
let _resumeVideo = null;
let _resumeVideoId = null;
let _resumeRestoredFor = null;       // videoId we already restored on this navigation
let _resumeLastSaveTs = 0;
let _resumeAttachedTo = null;        // current video element with our listeners

function _resumeLoad() {
    if (_resumeData) return _resumeData;
    try {
        const raw = localStorage.getItem(RESUME_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        if (parsed && parsed.videos && Array.isArray(parsed.order)) {
            _resumeData = parsed;
            return _resumeData;
        }
    } catch(e) {}
    _resumeData = { videos: {}, order: [] };
    return _resumeData;
}

function _resumePersist() {
    try { localStorage.setItem(RESUME_KEY, JSON.stringify(_resumeData)); } catch(e) {}
}

function _resumeGetVideoId() {
    if (location.pathname !== '/watch') return null;
    try {
        return new URLSearchParams(location.search).get('v') || null;
    } catch(e) { return null; }
}

function _resumeHasUrlTimeOverride() {
    try {
        const p = new URLSearchParams(location.search);
        // Any of these means user explicitly chose a time — respect it.
        return !!(p.get('t') || p.get('start') || p.get('time_continue'));
    } catch(e) { return false; }
}

function _resumeRecord(videoId, t, duration) {
    const data = _resumeLoad();
    // Treat near-end (>=95%) as "completed" — drop instead of save so we
    // don't resume at the very end on next visit.
    const completed = duration && (t >= duration - RESUME_END_GUARD);
    if (completed) {
        if (data.videos[videoId]) {
            delete data.videos[videoId];
            const idx = data.order.indexOf(videoId);
            if (idx !== -1) data.order.splice(idx, 1);
            _resumePersist();
        }
        return;
    }
    if (t < RESUME_MIN_TIME) return; // not enough watched to bother
    data.videos[videoId] = { t: Math.floor(t), d: Math.floor(duration || 0), u: Date.now() };
    const idx = data.order.indexOf(videoId);
    if (idx !== -1) data.order.splice(idx, 1);
    data.order.push(videoId);
    while (data.order.length > RESUME_MAX_VIDEOS) {
        const evict = data.order.shift();
        if (evict) delete data.videos[evict];
    }
    _resumePersist();
}

function _resumeOnTimeUpdate() {
    if (!SUITE_SETTINGS.playbackResume) return;
    if (!_resumeVideo || !_resumeVideoId) return;
    const now = Date.now();
    if (now - _resumeLastSaveTs < RESUME_MIN_SAVE) return;
    _resumeLastSaveTs = now;
    if (document.querySelector('.ad-showing') || _isAdInterruptingPlayer()) return;
    if (!_resumeVideo.duration || isNaN(_resumeVideo.duration)) return;
    _resumeRecord(_resumeVideoId, _resumeVideo.currentTime, _resumeVideo.duration);
}

function _resumeOnLoadedMetadata() {
    if (!SUITE_SETTINGS.playbackResume) return;
    if (!_resumeVideo || !_resumeVideoId) return;
    if (_resumeRestoredFor === _resumeVideoId) return;
    _resumeRestoredFor = _resumeVideoId;
    if (_resumeHasUrlTimeOverride()) return;
    const data = _resumeLoad();
    const entry = data.videos[_resumeVideoId];
    if (!entry) return;
    const dur = _resumeVideo.duration;
    if (!dur || isNaN(dur)) return;
    if (entry.t < RESUME_MIN_TIME) return;
    if (entry.t > dur - RESUME_END_GUARD) return;
    try { _resumeVideo.currentTime = entry.t; } catch(e) {}
}

function _resumeAttach() {
    if (!SUITE_SETTINGS.playbackResume) return;
    if (location.pathname !== '/watch') return;
    const videoId = _resumeGetVideoId();
    if (!videoId) return;
    const vid = document.querySelector('video.html5-main-video');
    if (!vid) return;
    // If we're already attached to this exact video for this id, nothing to do.
    if (_resumeAttachedTo === vid && _resumeVideoId === videoId) return;
    // Detach previous (handles SPA video element replacement).
    if (_resumeAttachedTo && _resumeAttachedTo !== vid) {
        _resumeAttachedTo.removeEventListener('timeupdate', _resumeOnTimeUpdate);
        _resumeAttachedTo.removeEventListener('loadedmetadata', _resumeOnLoadedMetadata);
    }
    _resumeVideo = vid;
    _resumeVideoId = videoId;
    _resumeAttachedTo = vid;
    _resumeLastSaveTs = 0;
    vid.addEventListener('timeupdate', _resumeOnTimeUpdate);
    vid.addEventListener('loadedmetadata', _resumeOnLoadedMetadata);
    // If metadata is already loaded (SPA back-nav), try restore now.
    if (vid.readyState >= 1) _resumeOnLoadedMetadata();
}

// Save once on unload/visibility hide as a safety net (timeupdate may have
// just been throttled out in the last second).
function _resumeFlush() {
    if (!SUITE_SETTINGS.playbackResume) return;
    if (!_resumeVideo || !_resumeVideoId) return;
    if (!_resumeVideo.duration || isNaN(_resumeVideo.duration)) return;
    _resumeRecord(_resumeVideoId, _resumeVideo.currentTime, _resumeVideo.duration);
}
window.addEventListener('pagehide', _resumeFlush);
document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'hidden') _resumeFlush();
});


// ============================================================
// STARTUP
// ============================================================
function startAllYTSystems() {
    adCheckTick();
    initUnifiedYTObserver();
    setInterval(function() { _idle(removeReelAds); }, 3000);

    fixWatchPageScroll(); observeScrollElements(); applyFocusMode();

    function onNavigate() {
        fixWatchPageScroll(); _speedApplied = false; _fullscreenApplied = false; _fullscreenRetryCount = 0;
        if (_fullscreenRetryTimer) { clearTimeout(_fullscreenRetryTimer); _fullscreenRetryTimer = null; }
        destroyRemainingTime();
        // Reset resume state for the new navigation; _resumeAttach below will
        // re-attach to the new video element / videoId.
        _resumeRestoredFor = null;
        requestAnimationFrame(function() {
            fixWatchPageScroll(); observeScrollElements(); applyDefaultSpeed();
            applyAutoTheater(); applyAutoFullscreen(); applyFocusMode();
            setTimeout(initRemainingTime, 1500);
            setTimeout(_resumeAttach, 500);
            setTimeout(_resumeAttach, 1500);
        });
    }
    document.addEventListener('yt-navigate-finish', onNavigate);
    document.addEventListener('yt-page-data-updated', onNavigate);

    setInterval(function() {
        if (location.pathname === '/watch') { fixWatchPageScroll(); observeScrollElements(); applyDefaultSpeed(); _resumeAttach(); }
    }, 5000);

    document.addEventListener('keydown', handleYTKeys);

    setTimeout(function() { applyDefaultSpeed(); applyAutoTheater(); applyAutoFullscreen(); initRemainingTime(); _resumeAttach(); }, 2000);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startAllYTSystems, { once: true });
else startAllYTSystems();

}); // END YouTube Shared Init
} // end if ENV.isYouTube


// ============================================================
// MODULE 2: YOUTUBE OLD STYLE UI (Non-Rounded Design v6.1.2)
// ============================================================
if (ENV.isYouTubeDesktop) {
_safeRun('Module2:YouTubeOldStyle', function() {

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
    static mergeDeep(target, ...sources) { if (!sources.length) return target; const source = sources.shift(); if (this.isObject(target) && this.isObject(source)) { for (const key in source) { if (this.isObject(source[key])) { if (!target[key]) Object.assign(target, { [key]: {} }); this.mergeDeep(target[key], source[key]); } else { Object.assign(target, { [key]: source[key] }); } } } return this.mergeDeep(target, ...sources); }
    static onNewScript(mutations) { for (var mut of mutations) { for (var node of mut.addedNodes) { YTP.bruteforce(); } } }
    static start() { this.observer.observe(document, {childList: true, subtree: true}); }
    static stop() { this.observer.disconnect(); }
    static bruteforce() { if (!window.yt || !window.yt.config_) return; this.mergeDeep(window.yt.config_, this._config); }
    static setCfgMulti(configs) { this.mergeDeep(this._config, configs); }
    static setExpMulti(exps) { if (!("EXPERIMENT_FLAGS" in this._config)) this._config.EXPERIMENT_FLAGS = {}; this.mergeDeep(this._config.EXPERIMENT_FLAGS, exps); }
    static decodePlyrFlags(flags) { var obj = {}, d = flags.split("&"); for (var i = 0; i < d.length; i++) { var f = d[i].split("="); obj[f[0]] = f[1]; } return obj; }
    static encodePlyrFlags(flags) { var k = Object.keys(flags), r = ""; for (var i = 0; i < k.length; i++) { if (i > 0) r += "&"; r += k[i] + "=" + flags[k[i]]; } return r; }
    static setPlyrFlags(flags) { if (!window.yt || !window.yt.config_ || !window.yt.config_.WEB_PLAYER_CONTEXT_CONFIGS) return; var cc = window.yt.config_.WEB_PLAYER_CONTEXT_CONFIGS; if (!("WEB_PLAYER_CONTEXT_CONFIGS" in this._config)) this._config.WEB_PLAYER_CONTEXT_CONFIGS = {}; for (var cfg in cc) { var df = this.decodePlyrFlags(cc[cfg].serializedExperimentFlags); this.mergeDeep(df, flags); this._config.WEB_PLAYER_CONTEXT_CONFIGS[cfg] = { serializedExperimentFlags: this.encodePlyrFlags(df) }; } }
}

window.addEventListener("yt-page-data-updated", function tmp() { YTP.stop(); for (var i = 0; i < ATTRS.length; i++) document.documentElement.removeAttribute(ATTRS[i]); window.removeEventListener("yt-page-data-updated", tmp); });
YTP.start(); YTP.setCfgMulti(CONFIGS); YTP.setExpMulti(EXPFLAGS); YTP.setPlyrFlags(PLYRFLAGS);

var oldStyleCSS = document.getElementById('__privacy_yt_suite_styles');
if (oldStyleCSS) {
    oldStyleCSS.textContent += 'html[dark]{--yt-spec-general-background-a:#181818!important;--yt-spec-general-background-b:#0f0f0f!important;--yt-spec-brand-background-primary:rgba(33,33,33,0.98)!important;--yt-spec-brand-background-solid:#272727!important;--yt-spec-10-percent-layer:rgba(255,255,255,0.1)!important}html:not([dark]){--yt-spec-general-background-a:#f9f9f9!important;--yt-spec-general-background-b:#f1f1f1!important;--yt-spec-brand-background-primary:rgba(255,255,255,0.98)!important;--yt-spec-brand-background-solid:#fff!important;--yt-spec-10-percent-layer:rgba(0,0,0,0.1)!important}ytd-masthead{background:var(--yt-spec-brand-background-solid)!important}ytd-app{background:var(--yt-spec-general-background-a)!important}#background.ytd-masthead,ytd-mini-guide-renderer,ytd-mini-guide-entry-renderer,#endpoint.yt-simple-endpoint.ytd-guide-entry-renderer.style-scope{background-color:var(--yt-spec-brand-background-solid)!important}#cinematics.ytd-watch-flexy{display:none!important}.style-scope.ytd-rich-item-renderer,ytd-thumbnail-overlay-toggle-button-renderer.style-scope.ytd-thumbnail{border-radius:2px!important}ytd-thumbnail[size="large"] a.ytd-thumbnail,ytd-thumbnail[size="large"]::before,ytd-thumbnail[size="medium"] a.ytd-thumbnail,ytd-thumbnail[size="medium"]::before{border-radius:0!important}#container.ytd-searchbox,.ytSearchboxComponentInputBox{border-radius:2px 0 0 2px!important}#search-icon-legacy.ytd-searchbox,.ytSearchboxComponentSearchButton{border-radius:0 2px 2px 0!important}yt-chip-cloud-chip-renderer{height:32px!important;border-radius:16px!important}ytd-menu-popup-renderer,.ytSheetViewModelContextual{border-radius:2px!important}#tooltip.tp-yt-paper-tooltip,.ytp-settings-menu{border-radius:2px!important}.ytp-videowall-still-image,ytd-multi-page-menu-renderer,#ytd-player.ytd-watch-flexy{border-radius:0!important}ytd-live-chat-frame[rounded-container],iframe.style-scope.ytd-live-chat-frame{border-radius:0!important}ytd-engagement-panel-section-list-renderer{border-radius:0!important}ytd-playlist-panel-renderer[modern-panels]:not([within-miniplayer]) #container.ytd-playlist-panel-renderer{border-radius:0!important}.yt-spec-button-shape-next--size-m{border-radius:2px!important;text-transform:uppercase!important}.yt-spec-button-shape-next--mono.yt-spec-button-shape-next--filled{border-radius:2px!important;text-transform:uppercase!important}#subscribe-button ytd-subscribe-button-renderer button{background:#ff0000!important;border-radius:2px!important;text-transform:uppercase!important}yt-interaction.ytd-guide-entry-renderer,ytd-guide-entry-renderer,ytd-mini-guide-entry-renderer{border-radius:0!important}ytd-guide-entry-renderer[guide-refresh]{width:100%!important}.ytp-progress-bar .ytp-scrubber-button{opacity:0!important}.ytp-progress-bar:hover .ytp-scrubber-button{opacity:1!important}.ytp-cairo-refresh-signature-moments .ytp-play-progress,.ytp-play-progress,.html5-play-progress,.YtProgressBarLineProgressBarPlayedRefresh{background:#ff0000!important}.ytp-fine-scrubbing-container{display:none!important}#background.ytd-masthead{opacity:1!important}';
}

function restoreTrending() { try { var d = {"navigationEndpoint":{"commandMetadata":{"webCommandMetadata":{"url":"/feed/explore","webPageType":"WEB_PAGE_TYPE_BROWSE","apiUrl":"/youtubei/v1/browse"}},"browseEndpoint":{"browseId":"FEtrending"}},"icon":{"iconType":"EXPLORE"},"formattedTitle":{"simpleText":"Explore"},"accessibility":{"accessibilityData":{"label":"Explore"}},"isPrimary":true}; var g = document.querySelector('#items > ytd-guide-entry-renderer:nth-child(2)'); if (g) g.data = d; var m = document.querySelector('#items > ytd-mini-guide-entry-renderer:nth-child(2)'); if (m) m.data = d; } catch(e) {} }
function waitForElm(sel) { return new Promise(function(resolve) { if (document.querySelector(sel)) return resolve(); var obs = new MutationObserver(function() { if (document.querySelector(sel)) { resolve(); obs.disconnect(); } }); obs.observe(document, { childList: true, subtree: true }); }); }
waitForElm("#items.ytd-guide-section-renderer").then(restoreTrending);
waitForElm("#items.ytd-mini-guide-section-renderer").then(restoreTrending);

var abtnconfig = { unsegmentLikeButton: false, noFlexibleItems: true };
function updateBtns() { try { var wf = document.querySelector("ytd-watch-flexy"); if (!wf || !wf.data) return; var results = wf.data.contents.twoColumnWatchNextResults.results.results.contents; for (var i = 0; i < results.length; i++) { if (results[i].videoPrimaryInfoRenderer) { var actions = results[i].videoPrimaryInfoRenderer.videoActions.menuRenderer; if (abtnconfig.noFlexibleItems && actions.flexibleItems) { for (var j = 0; j < actions.flexibleItems.length; j++) actions.topLevelButtons.push(actions.flexibleItems[j].menuFlexibleItemRenderer.topLevelButton); delete actions.flexibleItems; } } } var temp = wf.data; wf.data = {}; wf.data = temp; } catch(e) {} }
document.addEventListener("yt-page-data-updated", function(e) { if (e.detail && e.detail.pageType == "watch") _idle(updateBtns); });

}); // END Module 2
} // end if ENV.isYouTubeDesktop


// ============================================================
// MODULE 5: YOUTUBE AGE RESTRICTION BYPASS (v2.5.9)
// ============================================================
if (ENV.isYouTube) {
_safeRun('Module5:AgeBypass', function() {

(function iife(ranOnce) {
    if (this !== window && !ranOnce) {
        // Inject into page context via script element instead of eval()
        const _s = document.createElement('script');
        _s.textContent = '(' + iife.toString() + ')(true);';
        if (_appendToHead(_s)) _s.remove(); // queued nodes run (and stay) when flushed
        return;
    }

    const UNLOCKABLE_PLAYABILITY_STATUSES = ['AGE_VERIFICATION_REQUIRED', 'AGE_CHECK_REQUIRED', 'CONTENT_CHECK_REQUIRED', 'LOGIN_REQUIRED'];
    const VALID_PLAYABILITY_STATUSES = ['OK', 'LIVE_STREAM_OFFLINE'];
    const ACCOUNT_PROXY_SERVER_HOST = 'https://youtube-proxy.zerody.one';
    const VIDEO_PROXY_SERVER_HOST = 'https://ny.4everproxy.com';
    let ENABLE_UNLOCK_CONFIRMATION_EMBED = true, ENABLE_UNLOCK_NOTIFICATION = true, SKIP_CONTENT_WARNINGS = true;
    const GOOGLE_AUTH_HEADER_NAMES = ['Authorization', 'X-Goog-AuthUser', 'X-Origin'];
    const BLURRED_THUMBNAIL_SQP_LENGTHS = [32, 48, 56, 68, 72, 84, 88];

    var Config = window[Symbol()] = { UNLOCKABLE_PLAYABILITY_STATUSES, VALID_PLAYABILITY_STATUSES, ACCOUNT_PROXY_SERVER_HOST, VIDEO_PROXY_SERVER_HOST, ENABLE_UNLOCK_CONFIRMATION_EMBED, ENABLE_UNLOCK_NOTIFICATION, SKIP_CONTENT_WARNINGS, GOOGLE_AUTH_HEADER_NAMES, BLURRED_THUMBNAIL_SQP_LENGTHS };

    function isGoogleVideoUrl(url) { return url.host.includes('.googlevideo.com'); }
    function isGoogleVideoUnlockRequired(u, id) { return new URLSearchParams(u.search).get('gcr') && new URLSearchParams(u.search).get('id') === id; }

    const nativeJSONParse = window.JSON.parse;
    const nativeXMLHttpRequestOpen = window.XMLHttpRequest.prototype.open;
    const isDesktop = window.location.host !== 'm.youtube.com';
    const isMusic = window.location.host === 'music.youtube.com';
    const isEmbed = window.location.pathname.indexOf('/embed/') === 0;
    const isConfirmed = window.location.search.includes('unlock_confirmed');

    class Deferred { constructor() { return Object.assign(new Promise((resolve, reject) => { this.resolve = resolve; this.reject = reject; }), this); } }
    function createElement(tag, opts) { const n = document.createElement(tag); opts && Object.assign(n, opts); return n; }
    function isObject(o) { return o !== null && typeof o === 'object'; }
    function findNestedObjectsByAttributeNames(obj, names) { var r = []; if (names.every(k => typeof obj[k] !== 'undefined')) r.push(obj); Object.keys(obj).forEach(k => { if (obj[k] && typeof obj[k] === 'object') r.push(...findNestedObjectsByAttributeNames(obj[k], names)); }); return r; }
    function pageLoaded() { if (document.readyState === 'complete') return Promise.resolve(); const d = new Deferred(); window.addEventListener('load', d.resolve, { once: true }); return d; }
    function createDeepCopy(o) { return nativeJSONParse(JSON.stringify(o)); }
    function getYtcfgValue(n) { var _w; return (_w = window.ytcfg) === null || _w === void 0 ? void 0 : _w.get(n); }
    function getSignatureTimestamp() { return getYtcfgValue('STS') || (() => { var _d; const p = (_d = document.querySelector('script[src*="/base.js"]')) === null || _d === void 0 ? void 0 : _d.src; if (!p) return; const x = new XMLHttpRequest(); x.open('GET', p, false); x.send(null); return parseInt(x.responseText.match(/signatureTimestamp:([0-9]*)/)[1]); })(); }
    function isUserLoggedIn() { if (typeof getYtcfgValue('LOGGED_IN') === 'boolean') return getYtcfgValue('LOGGED_IN'); if (typeof getYtcfgValue('DELEGATED_SESSION_ID') === 'string') return true; if (parseInt(getYtcfgValue('SESSION_INDEX')) >= 0) return true; return false; }
    function getCurrentVideoStartTime(vid) { if (window.location.href.includes(vid)) { var _r; const s = (_r = new URLSearchParams(window.location.search).get('t') || new URLSearchParams(window.location.search).get('start') || new URLSearchParams(window.location.search).get('time_continue')) === null || _r === void 0 ? void 0 : _r.replace('s', ''); if (s && !isNaN(s)) return parseInt(s); } return 0; }
    function setUrlParams(params) { const u = new URLSearchParams(window.location.search); for (const p in params) u.set(p, params[p]); window.location.search = u; }
    function waitForElement(sel, timeout) { const d = new Deferred(); const iv = setInterval(() => { const e = document.querySelector(sel); if (e) { clearInterval(iv); d.resolve(e); } }, 100); if (timeout) setTimeout(() => { clearInterval(iv); d.reject(); }, timeout); return d; }
    function parseRelativeUrl(url) { if (typeof url !== 'string') return null; if (url.indexOf('/') === 0) url = window.location.origin + url; try { return url.indexOf('https://') === 0 ? new window.URL(url) : null; } catch { return null; } }
    function isWatchNextObject(pd) { var _c; if (!(pd !== null && pd !== void 0 && pd.contents) || !(pd !== null && pd !== void 0 && (_c = pd.currentVideoEndpoint) !== null && _c !== void 0 && (_c = _c.watchEndpoint) !== null && _c !== void 0 && _c.videoId)) return false; return !!pd.contents.twoColumnWatchNextResults || !!pd.contents.singleColumnWatchNextResults; }
    function isWatchNextSidebarEmpty(pd) { if (isDesktop) { var _c1; const r = (_c1 = pd.contents) === null || _c1 === void 0 || (_c1 = _c1.twoColumnWatchNextResults) === null || _c1 === void 0 || (_c1 = _c1.secondaryResults) === null || _c1 === void 0 || (_c1 = _c1.secondaryResults) === null || _c1 === void 0 ? void 0 : _c1.results; return !r; } var _c2; const content = (_c2 = pd.contents) === null || _c2 === void 0 || (_c2 = _c2.singleColumnWatchNextResults) === null || _c2 === void 0 || (_c2 = _c2.results) === null || _c2 === void 0 || (_c2 = _c2.results) === null || _c2 === void 0 ? void 0 : _c2.contents; const result = content === null || content === void 0 ? void 0 : content.find(e => { var _i; return ((_i = e.itemSectionRenderer) === null || _i === void 0 ? void 0 : _i.targetId) === 'watch-next-feed'; }); return typeof (result === null || result === void 0 ? void 0 : result.itemSectionRenderer) !== 'object'; }
    function isPlayerObject(pd) { return (pd === null || pd === void 0 ? void 0 : pd.videoDetails) && (pd === null || pd === void 0 ? void 0 : pd.playabilityStatus); }
    function isEmbeddedPlayerObject(pd) { return typeof (pd === null || pd === void 0 ? void 0 : pd.previewPlayabilityStatus) === 'object'; }
    function isAgeRestricted(ps) { if (!(ps !== null && ps !== void 0 && ps.status)) return false; if (ps.desktopLegacyAgeGateReason) return true; if (Config.UNLOCKABLE_PLAYABILITY_STATUSES.includes(ps.status)) return true; var _e; return isEmbed && ((_e = ps.errorScreen) === null || _e === void 0 || (_e = _e.playerErrorMessageRenderer) === null || _e === void 0 || (_e = _e.reason) === null || _e === void 0 || (_e = _e.runs) === null || _e === void 0 || (_e = _e.find(x => x.navigationEndpoint)) === null || _e === void 0 || (_e = _e.navigationEndpoint) === null || _e === void 0 || (_e = _e.urlEndpoint) === null || _e === void 0 || (_e = _e.url) === null || _e === void 0 ? void 0 : _e.includes('/2802167')); }
    function isSearchResult(pd) { var _c3, _c4, _or; return typeof (pd === null || pd === void 0 || (_c3 = pd.contents) === null || _c3 === void 0 ? void 0 : _c3.twoColumnSearchResultsRenderer) === 'object' || (pd === null || pd === void 0 || (_c4 = pd.contents) === null || _c4 === void 0 || (_c4 = _c4.sectionListRenderer) === null || _c4 === void 0 ? void 0 : _c4.targetId) === 'search-feed' || (pd === null || pd === void 0 || (_or = pd.onResponseReceivedCommands) === null || _or === void 0 || (_or = _or.find(x => x.appendContinuationItemsAction)) === null || _or === void 0 || (_or = _or.appendContinuationItemsAction) === null || _or === void 0 ? void 0 : _or.targetId) === 'search-feed'; }
    function attach$4(obj, prop, onCall) { if (!obj || typeof obj[prop] !== 'function') return; let original = obj[prop]; obj[prop] = function() { try { onCall(arguments); } catch {} original.apply(this, arguments); }; }

    const logPrefix = '%cSimple-YouTube-Age-Restriction-Bypass:'; const logPrefixStyle = 'background-color: #1e5c85; color: #fff; font-size: 1.2em;';
    function error(err, msg) { console.error(logPrefix, logPrefixStyle, msg, err); }
    function info(msg) { console.info(logPrefix, logPrefixStyle, msg); }

    function attach$3(onInitialData) { interceptObjectProperty('playerResponse', (obj, pr) => { if (isObject(obj.response)) onInitialData(obj.response); pr.unlocked = false; onInitialData(pr); return pr.unlocked ? createDeepCopy(pr) : pr; }); window.addEventListener('DOMContentLoaded', () => { if (isObject(window.ytInitialData)) onInitialData(window.ytInitialData); }); }
    function interceptObjectProperty(prop, onSet) { var _o; const dk = '__SYARB_' + prop; const { get: getter, set: setter } = (_o = Object.getOwnPropertyDescriptor(Object.prototype, prop)) !== null && _o !== void 0 ? _o : { set(v) { this[dk] = v; }, get() { return this[dk]; } }; Object.defineProperty(Object.prototype, prop, { set(v) { setter.call(this, isObject(v) ? onSet(this, v) : v); }, get() { return getter.call(this); }, configurable: true }); }
    function attach$2(onJson) { window.JSON.parse = function() { const d = nativeJSONParse.apply(this, arguments); return isObject(d) ? onJson(d) : d; }; }
    function attach$1(onReq) { if (typeof window.Request !== 'function') return; window.Request = new Proxy(window.Request, { construct(target, args) { const [url, options] = args; try { const p = parseRelativeUrl(url); const m = onReq(p, options); if (m) args[0] = m.toString(); } catch (err) { error(err, 'Failed to intercept Request()'); } return Reflect.construct(...arguments); } }); }
    function attach(onXhr) { XMLHttpRequest.prototype.open = function(method, url) { try { let p = parseRelativeUrl(url); if (p) { const m = onXhr(method, p, this); if (m) arguments[1] = m.toString(); } } catch (err) { error(err, 'Failed to intercept XMLHttpRequest.open()'); } nativeXMLHttpRequestOpen.apply(this, arguments); }; }

    const lsPrefix = 'SYARB_';
    function set(k, v) { localStorage.setItem(lsPrefix + k, JSON.stringify(v)); }
    function get(k) { try { return JSON.parse(localStorage.getItem(lsPrefix + k)); } catch { return null; } }

    function getPlayer$1(payload, useAuth) { return sendInnertubeRequest('v1/player', payload, useAuth); }
    function getNext$1(payload, useAuth) { return sendInnertubeRequest('v1/next', payload, useAuth); }
    function sendInnertubeRequest(ep, payload, useAuth) {
        try {
            const x = new XMLHttpRequest();
            x.open('POST', '/youtubei/' + ep + '?key=' + getYtcfgValue('INNERTUBE_API_KEY') + '&prettyPrint=false', false);
            if (useAuth && isUserLoggedIn()) { x.withCredentials = true; Config.GOOGLE_AUTH_HEADER_NAMES.forEach(h => { x.setRequestHeader(h, get(h)); }); }
            x.send(JSON.stringify(payload));
            return nativeJSONParse(x.responseText);
        } catch (err) {
            error(err, 'Innertube request failed for ' + ep);
            return { errorMessage: 'Innertube request failed: ' + (err.message || err) };
        }
    }
    var innertube = { getPlayer: getPlayer$1, getNext: getNext$1 };

    let nextResponseCache = {};
    function getGoogleVideoUrl(u) { return Config.VIDEO_PROXY_SERVER_HOST + '/direct/' + btoa(u.toString()); }
    function getPlayer(payload) { if (!nextResponseCache[payload.videoId] && !isMusic && !isEmbed) payload.includeNext = 1; return sendRequest('getPlayer', payload); }
    function getNext(payload) { if (nextResponseCache[payload.videoId]) return nextResponseCache[payload.videoId]; return sendRequest('getNext', payload); }
    function sendRequest(ep, payload) {
        const qp = new URLSearchParams(payload);
        const url = Config.ACCOUNT_PROXY_SERVER_HOST + '/' + ep + '?' + qp + '&client=js';
        try {
            const x = new XMLHttpRequest();
            x.open('GET', url, false);
            x.send(null);
            if (x.status < 200 || x.status >= 400) {
                error(new Error('HTTP ' + x.status), 'Proxy API returned error status');
                return { errorMessage: 'Proxy returned HTTP ' + x.status };
            }
            const pr = nativeJSONParse(x.responseText);
            pr.proxied = true;
            if (pr.nextResponse) { nextResponseCache[payload.videoId] = pr.nextResponse; delete pr.nextResponse; }
            return pr;
        } catch (err) {
            error(err, 'Proxy API Error — server may be offline');
            return { errorMessage: 'Proxy connection failed: ' + (err.message || 'Network error') };
        }
    }
    var proxy = { getPlayer, getNext, getGoogleVideoUrl };

    function getUnlockStrategies$1(vid, reason) { var _g; const cn = getYtcfgValue('INNERTUBE_CLIENT_NAME') || 'WEB'; const cv = getYtcfgValue('INNERTUBE_CLIENT_VERSION') || '2.20220203.04.00'; const hl = getYtcfgValue('HL'); const theme = (_g = getYtcfgValue('INNERTUBE_CONTEXT').client.userInterfaceTheme) !== null && _g !== void 0 ? _g : document.documentElement.hasAttribute('dark') ? 'USER_INTERFACE_THEME_DARK' : 'USER_INTERFACE_THEME_LIGHT'; return [{ name: 'Content Warning Bypass', skip: !reason || !reason.includes('CHECK_REQUIRED'), optionalAuth: true, payload: { context: { client: { clientName: cn, clientVersion: cv, hl, userInterfaceTheme: theme } }, videoId: vid, racyCheckOk: true, contentCheckOk: true }, endpoint: innertube }, { name: 'Account Proxy', payload: { videoId: vid, clientName: cn, clientVersion: cv, hl, userInterfaceTheme: theme, isEmbed: +isEmbed, isConfirmed: +isConfirmed }, endpoint: proxy }]; }

    function getUnlockStrategies(vid, reason) { const cn = getYtcfgValue('INNERTUBE_CLIENT_NAME') || 'WEB'; const cv = getYtcfgValue('INNERTUBE_CLIENT_VERSION') || '2.20220203.04.00'; const sts = getSignatureTimestamp(); const start = getCurrentVideoStartTime(vid); const hl = getYtcfgValue('HL'); return [{ name: 'Content Warning Bypass', skip: !reason || !reason.includes('CHECK_REQUIRED'), optionalAuth: true, payload: { context: { client: { clientName: cn, clientVersion: cv, hl } }, playbackContext: { contentPlaybackContext: { signatureTimestamp: sts } }, videoId: vid, startTimeSecs: start, racyCheckOk: true, contentCheckOk: true }, endpoint: innertube }, { name: 'TV Embedded Player', requiresAuth: false, payload: { context: { client: { clientName: 'TVHTML5_SIMPLY_EMBEDDED_PLAYER', clientVersion: '2.0', clientScreen: 'WATCH', hl }, thirdParty: { embedUrl: 'https://www.youtube.com/' } }, playbackContext: { contentPlaybackContext: { signatureTimestamp: sts } }, videoId: vid, startTimeSecs: start, racyCheckOk: true, contentCheckOk: true }, endpoint: innertube }, { name: 'Creator + Auth', requiresAuth: true, payload: { context: { client: { clientName: 'WEB_CREATOR', clientVersion: '1.20210909.07.00', hl } }, playbackContext: { contentPlaybackContext: { signatureTimestamp: sts } }, videoId: vid, startTimeSecs: start, racyCheckOk: true, contentCheckOk: true }, endpoint: innertube }, { name: 'Account Proxy', payload: { videoId: vid, reason, clientName: cn, clientVersion: cv, signatureTimestamp: sts, startTimeSecs: start, hl, isEmbed: +isEmbed, isConfirmed: +isConfirmed }, endpoint: proxy }]; }

    var btnTpl = '<div style="margin-top:15px!important;padding:3px 10px;margin:0 auto;background-color:#4d4d4d;width:fit-content;font-size:1.2em;text-transform:uppercase;border-radius:3px;cursor:pointer"><div class="button-text"></div></div>';
    let buttons = {};
    async function addButton(id, text, bg, onClick) { const es = await waitForElement('.ytp-error', 2000); const be = createElement('div', { class: 'button-container', innerHTML: btnTpl }); be.getElementsByClassName('button-text')[0].innerText = text; if (bg) be.querySelector(':scope > div').style['background-color'] = bg; if (typeof onClick === 'function') be.addEventListener('click', onClick); if (buttons[id] && buttons[id].isConnected) return; buttons[id] = be; es.append(be); }
    function removeButton(id) { if (buttons[id] && buttons[id].isConnected) buttons[id].remove(); }
    const confirmBtnId = 'confirmButton';
    function isConfirmationRequired() { return !isConfirmed && isEmbed && Config.ENABLE_UNLOCK_CONFIRMATION_EMBED; }
    function requestConfirmation() { addButton(confirmBtnId, 'Click to unlock', null, () => { removeButton(confirmBtnId); setUrlParams({ unlock_confirmed: 1, autoplay: 1 }); }); }

    const template = isDesktop ? '<tp-yt-paper-toast></tp-yt-paper-toast>\n' : '<c3-toast><ytm-notification-action-renderer><div class="notification-action-response-text"></div></ytm-notification-action-renderer></c3-toast>\n';
    const nToastContainer = createElement('div', { id: 'toast-container', innerHTML: template });
    const nToast = nToastContainer.querySelector(':scope > *');
    if (isMusic) nToast.style['margin-bottom'] = '85px';
    if (!isDesktop) { nToast.nMessage = nToast.querySelector('.notification-action-response-text'); nToast.show = (msg) => { nToast.nMessage.innerText = msg; nToast.setAttribute('dir', 'in'); setTimeout(() => nToast.setAttribute('dir', 'out'), nToast.duration + 225); }; }
    async function show(message, duration = 5) { if (!Config.ENABLE_UNLOCK_NOTIFICATION || isEmbed) return; await pageLoaded(); if (document.visibilityState === 'hidden') return; if (!nToastContainer.isConnected) document.documentElement.append(nToastContainer); nToast.duration = duration * 1000; nToast.show(message); }
    var Toast = { show };

    const msgs = { success: 'Age-restricted video successfully unlocked!', fail: 'Unable to unlock this video — More info in dev console' };
    let lastPlayerUnlockVideoId = null, lastPlayerUnlockReason = null, lastProxiedGoogleVideoUrlParams, cachedPlayerResponse = {};
    function getLastProxiedGoogleVideoId() { return lastProxiedGoogleVideoUrlParams === null || lastProxiedGoogleVideoUrlParams === void 0 ? void 0 : lastProxiedGoogleVideoUrlParams.get('id'); }

    function unlockResponse$1(pr) {
        if (isConfirmationRequired()) { info('Unlock confirmation required.'); requestConfirmation(); return; }
        const vid = (pr.videoDetails === null || pr.videoDetails === void 0 ? void 0 : pr.videoDetails.videoId) || getYtcfgValue('PLAYER_VARS').video_id;
        const reason = (pr.playabilityStatus === null || pr.playabilityStatus === void 0 ? void 0 : pr.playabilityStatus.status) || (pr.previewPlayabilityStatus === null || pr.previewPlayabilityStatus === void 0 ? void 0 : pr.previewPlayabilityStatus.status);
        if (!Config.SKIP_CONTENT_WARNINGS && reason.includes('CHECK_REQUIRED')) return;
        lastPlayerUnlockVideoId = vid; lastPlayerUnlockReason = reason;
        const unlocked = getUnlockedPlayerResponse(vid, reason);
        if (unlocked.errorMessage) { Toast.show(msgs.fail + ' (ProxyError)', 10); throw new Error('Player Unlock Failed: ' + unlocked.errorMessage); }
        if (!Config.VALID_PLAYABILITY_STATUSES.includes(unlocked.playabilityStatus === null || unlocked.playabilityStatus === void 0 ? void 0 : unlocked.playabilityStatus.status)) { Toast.show(msgs.fail + ' (PlayabilityError)', 10); throw new Error('Player Unlock Failed'); }
        if (unlocked.proxied && unlocked.streamingData !== null && unlocked.streamingData !== void 0 && unlocked.streamingData.adaptiveFormats) { const ct = unlocked.streamingData.adaptiveFormats.find(x => x.signatureCipher); const vu = ct ? new URLSearchParams(ct.signatureCipher).get('url') : (unlocked.streamingData.adaptiveFormats.find(x => x.url) || {}).url; lastProxiedGoogleVideoUrlParams = vu ? new URLSearchParams(new window.URL(vu).search) : null; }
        if (pr.previewPlayabilityStatus) pr.previewPlayabilityStatus = unlocked.playabilityStatus;
        Object.assign(pr, unlocked); pr.unlocked = true; Toast.show(msgs.success);
    }

    function getUnlockedPlayerResponse(vid, reason) { if (cachedPlayerResponse.videoId === vid) return createDeepCopy(cachedPlayerResponse); const strategies = getUnlockStrategies(vid, reason); let unlocked = {}; strategies.every((s, i) => { if (s.skip || s.requiresAuth && !isUserLoggedIn()) return true; info('Trying Player Unlock #' + (i + 1) + ' (' + s.name + ')'); try { unlocked = s.endpoint.getPlayer(s.payload, s.requiresAuth || s.optionalAuth); } catch (err) { error(err, 'Player Unlock #' + (i + 1) + ' failed'); } const valid = Config.VALID_PLAYABILITY_STATUSES.includes(unlocked === null || unlocked === void 0 || (unlocked.playabilityStatus === null || unlocked.playabilityStatus === void 0 ? void 0 : unlocked.playabilityStatus.status)); if (valid) { if (!unlocked.trackingParams || !(unlocked.responseContext !== null && unlocked.responseContext !== void 0 && unlocked.responseContext.mainAppWebResponseContext !== null && unlocked.responseContext.mainAppWebResponseContext !== void 0 && unlocked.responseContext.mainAppWebResponseContext.trackingParam)) { unlocked.trackingParams = 'CAAQu2kiEwjor8uHyOL_AhWOvd4KHavXCKw='; unlocked.responseContext = { mainAppWebResponseContext: { trackingParam: 'kx_fmPxhoPZRzgL8kzOwANUdQh8ZwHTREkw2UqmBAwpBYrzRgkuMsNLBwOcCE59TDtslLKPQ-SS' } }; } if (s.payload.startTimeSecs && s.name === 'Account Proxy') unlocked.playerConfig = { playbackStartConfig: { startSeconds: s.payload.startTimeSecs } }; } return !valid; }); cachedPlayerResponse = { videoId: vid, ...createDeepCopy(unlocked) }; return unlocked; }

    let cachedNextResponse = {};
    function unlockResponse(orig) { const vid = orig.currentVideoEndpoint.watchEndpoint.videoId; if (!vid || vid !== lastPlayerUnlockVideoId) return; const unlocked = getUnlockedNextResponse(vid); if (isWatchNextSidebarEmpty(unlocked)) throw new Error('Sidebar Unlock Failed'); mergeNextResponse(orig, unlocked); }
    function getUnlockedNextResponse(vid) { if (cachedNextResponse.videoId === vid) return createDeepCopy(cachedNextResponse); const strategies = getUnlockStrategies$1(vid, lastPlayerUnlockReason); let unlocked = {}; strategies.every((s, i) => { if (s.skip) return true; info('Trying Next Unlock #' + (i + 1)); try { unlocked = s.endpoint.getNext(s.payload, s.optionalAuth); } catch (err) { error(err, 'Next Unlock failed'); } return isWatchNextSidebarEmpty(unlocked); }); cachedNextResponse = { videoId: vid, ...createDeepCopy(unlocked) }; return unlocked; }
    function mergeNextResponse(orig, unlocked) { if (isDesktop) { orig.contents.twoColumnWatchNextResults.secondaryResults = unlocked.contents.twoColumnWatchNextResults.secondaryResults; try { const ov = orig.contents.twoColumnWatchNextResults.results.results.contents.find(x => x.videoSecondaryInfoRenderer).videoSecondaryInfoRenderer; const uv = unlocked.contents.twoColumnWatchNextResults.results.results.contents.find(x => x.videoSecondaryInfoRenderer).videoSecondaryInfoRenderer; if (uv.description) ov.description = uv.description; else if (uv.attributedDescription) ov.attributedDescription = uv.attributedDescription; } catch(e) {} return; } var _un; const feed = (_un = unlocked.contents) === null || _un === void 0 || (_un = _un.singleColumnWatchNextResults) === null || _un === void 0 || (_un = _un.results) === null || _un === void 0 || (_un = _un.results) === null || _un === void 0 || (_un = _un.contents) === null || _un === void 0 ? void 0 : _un.find(x => { var _i; return ((_i = x.itemSectionRenderer) === null || _i === void 0 ? void 0 : _i.targetId) === 'watch-next-feed'; }); if (feed) orig.contents.singleColumnWatchNextResults.results.results.contents.push(feed); try { const od = orig.engagementPanels.find(x => x.engagementPanelSectionListRenderer).engagementPanelSectionListRenderer.content.structuredDescriptionContentRenderer.items.find(x => x.expandableVideoDescriptionBodyRenderer); const ud = unlocked.engagementPanels.find(x => x.engagementPanelSectionListRenderer).engagementPanelSectionListRenderer.content.structuredDescriptionContentRenderer.items.find(x => x.expandableVideoDescriptionBodyRenderer); if (ud.expandableVideoDescriptionBodyRenderer) od.expandableVideoDescriptionBodyRenderer = ud.expandableVideoDescriptionBodyRenderer; } catch(e) {} }

    function handleXhrOpen(method, url, xhr) { let pu = unlockGoogleVideo(url); if (pu) { Object.defineProperty(xhr, 'withCredentials', { set: () => {}, get: () => false }); return pu; } if (url.pathname.indexOf('/youtubei/') === 0) attach$4(xhr, 'setRequestHeader', ([hn, hv]) => { if (Config.GOOGLE_AUTH_HEADER_NAMES.includes(hn)) set(hn, hv); }); if (Config.SKIP_CONTENT_WARNINGS && method === 'POST' && ['/youtubei/v1/player', '/youtubei/v1/next'].includes(url.pathname)) attach$4(xhr, 'send', (args) => { if (typeof args[0] === 'string') args[0] = setContentCheckOk(args[0]); }); }
    function handleFetchRequest(url, opts) { let nu = unlockGoogleVideo(url); if (nu) { if (opts.credentials) opts.credentials = 'omit'; return nu; } if (url.pathname.indexOf('/youtubei/') === 0 && isObject(opts.headers)) { for (let h in opts.headers) if (Config.GOOGLE_AUTH_HEADER_NAMES.includes(h)) set(h, opts.headers[h]); } if (Config.SKIP_CONTENT_WARNINGS && ['/youtubei/v1/player', '/youtubei/v1/next'].includes(url.pathname)) opts.body = setContentCheckOk(opts.body); }
    function unlockGoogleVideo(url) { if (Config.VIDEO_PROXY_SERVER_HOST && isGoogleVideoUrl(url) && isGoogleVideoUnlockRequired(url, getLastProxiedGoogleVideoId())) return proxy.getGoogleVideoUrl(url); }
    function setContentCheckOk(body) { try { let p = JSON.parse(body); if (p.videoId) { p.contentCheckOk = true; p.racyCheckOk = true; return JSON.stringify(p); } } catch {} return body; }
    function processThumbnails(obj) { for (const t of findNestedObjectsByAttributeNames(obj, ['url', 'height'])) { if (t.url.indexOf('?sqp=') !== -1 && Config.BLURRED_THUMBNAIL_SQP_LENGTHS.includes(new URL(t.url).searchParams.get('sqp').length)) t.url = t.url.split('?')[0]; } }

    try { attach$3(processYtData); attach$2(processYtData); attach(handleXhrOpen); attach$1(handleFetchRequest); } catch (err) { error(err, 'Error while attaching data interceptors'); }

    function processYtData(ytData) {
        try { if (isPlayerObject(ytData) && isAgeRestricted(ytData.playabilityStatus)) unlockResponse$1(ytData); else if (isEmbeddedPlayerObject(ytData) && isAgeRestricted(ytData.previewPlayabilityStatus)) unlockResponse$1(ytData); } catch (err) { error(err, 'Video unlock failed'); }
        try { if (isWatchNextObject(ytData) && isWatchNextSidebarEmpty(ytData)) unlockResponse(ytData); if (isWatchNextObject(ytData.response) && isWatchNextSidebarEmpty(ytData.response)) unlockResponse(ytData.response); } catch (err) { error(err, 'Sidebar unlock failed'); }
        try { if (isSearchResult(ytData)) processThumbnails(ytData); } catch (err) { error(err, 'Thumbnail unlock failed'); }
        return ytData;
    }
})();

}); // END Module 5
} // end if ENV.isYouTube

// ============================================================
// END OF GOOGLE PRIVACY & YOUTUBE ENHANCEMENT SUITE
// ============================================================
})(); // END IIFE WRAPPER
