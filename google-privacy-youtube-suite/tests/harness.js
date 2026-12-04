'use strict';
// Behavioural test harness for "Google Privacy & YouTube Enhancement Suite".
// Not part of the userscript: nothing in tests/ ships to users.
//
// Usage, from google-privacy-youtube-suite/:
//   node tests/harness.js "Google Privacy & YouTube Enhancement Suite.js"          (all checks)
//   node tests/harness.js "Google Privacy & YouTube Enhancement Suite.js" shorts   (names matching /shorts/)
// Needs Playwright with Chromium:  npm i playwright && npx playwright install chromium
//
// Every request is answered locally (route.fulfill), so no real Google/YouTube traffic happens.
// Stub pages are served at the REAL hostnames: the script gates almost everything on
// location.hostname, so a localhost page would exercise nothing. The userscript is inlined at the
// top of <head> (document-start); check 1 uses addInitScript, which runs before <html> exists.
// Kinds: 'bug' = a defect of 3.7.0 that must stay fixed; 'feature' = behaviour that must keep working.
// Result on 3.7.0: 1/29. On 4.1.0: 29/29.
const { chromium } = require('playwright');
const fs = require('fs');

const SRC = fs.readFileSync(process.argv[2], 'utf8');
const ONLY = process.argv[3] ? new RegExp(process.argv[3]) : null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const INLINE_US = '<script>' + SRC.replace(/<\/script/gi, '<\\/script') + '</script>';

// ---------- stub page builders ----------
function doc(body, opts = {}) {
    const pre = opts.settings
        ? '<script>localStorage.setItem("__pyt_suite_settings__",' + JSON.stringify(JSON.stringify(Object.assign({ settingsVersion: 2 }, opts.settings))) + ');</script>'
        : '';
    const us = opts.inject === false ? '' : INLINE_US;
    return '<!doctype html><html><head>' + pre + us + (opts.head || '') + '</head><body>' + body + (opts.tail || '') + '</body></html>';
}

// <video> spy: real element, but duration/currentTime/paused/readyState/play/pause are scripted.
const VIDEO_SPY = `<script>(function(){
  var v = document.querySelector('video.html5-main-video'); if (!v) return;
  var st = window.__vid = { t: 10, dur: 100, paused: true, plays: 0, pauses: 0 };
  Object.defineProperty(v, 'duration', { get: function(){ return st.dur; } });
  Object.defineProperty(v, 'currentTime', { get: function(){ return st.t; }, set: function(x){ st.t = x; } });
  Object.defineProperty(v, 'paused', { get: function(){ return st.paused; } });
  Object.defineProperty(v, 'readyState', { get: function(){ return 4; } });
  v.play = function(){ st.plays++; st.paused = false; try { v.dispatchEvent(new Event('play')); } catch (e) {} return Promise.resolve(); };
  v.pause = function(){ st.pauses++; st.paused = true; };
})();</script>`;

const PLAYER = '<div id="movie_player" class="html5-video-player"><video class="html5-main-video"></video><div class="ytp-time-display"></div></div>';

// ---------- runner ----------
const results = [];
async function test(name, kind, fn) {
    if (ONLY && !ONLY.test(name)) return;
    const ctx = await browser.newContext({ viewport: { width: 1300, height: 800 } });
    const errors = [];
    const routes = [];          // [matcher(url) -> response]
    const requests = [];
    await ctx.route('**/*', async (route) => {
        const url = route.request().url();
        requests.push(url);
        for (const [m, resp] of routes) {
            if (m(url)) {
                const r = typeof resp === 'function' ? resp(url) : resp;
                return route.fulfill(Object.assign({ status: 200, contentType: 'text/html; charset=utf-8' }, r));
            }
        }
        if (url.startsWith('https://sponsor.ajay.app/')) return route.fulfill({ status: 404, contentType: 'text/plain', headers: { 'Access-Control-Allow-Origin': '*' }, body: 'Not Found' });
        return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: doc('<p>default stub</p>', { inject: false }) });
    });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push('pageerror: ' + String(e.message || e).slice(0, 160)));
    page.on('console', (m) => { const t = m.text(); if (/\[PrivacySuite\] .+ error:/.test(t) || (m.type() === 'error' && /PrivacySuite/.test(t))) errors.push('console: ' + t.slice(0, 160)); });
    const serve = (m, resp) => routes.push([typeof m === 'string' ? (u) => u.startsWith(m) : m, resp]);
    let pass = false, detail = '';
    try {
        const r = await fn({ ctx, page, serve, requests, errors });
        pass = !!r.pass; detail = r.detail || '';
    } catch (e) { detail = 'harness exception: ' + String(e.message || e).split('\n')[0]; }
    if (errors.length && !/allow-errors/.test(kind)) { pass = false; detail += ' | ' + errors.length + ' error(s): ' + errors[0]; }
    results.push({ name, kind: kind.replace(/,?allow-errors/, ''), pass, detail });
    await ctx.close();
}

let browser;
(async () => {
    browser = await chromium.launch();

    // 1. Pure document-start (no <html> yet): the script must not crash.
    await test('docstart-null-root', 'bug', async ({ ctx, page, serve }) => {
        serve('https://www.google.com/', { body: doc('<div id="rso"></div>', { inject: false }) });
        await ctx.addInitScript({ content: SRC });
        await page.goto('https://www.google.com/search?q=test');
        await sleep(600);
        const ok = await page.evaluate(() => !!document.getElementById('__pyt_suite_global_styles'));
        return { pass: ok, detail: 'global <style> present=' + ok };
    });

    // 2. google.com/url link on a ccTLD Google (relies on the 'www.google.com' literal).
    await test('decode-google-url-on-ccTLD', 'bug', async ({ page, serve }) => {
        serve('https://www.google.co.uk/', { body: doc('<a id="l" href="https://www.google.com/url?q=https://example.com/page&sa=U">r</a>') });
        await page.goto('https://www.google.co.uk/search?q=t');
        await page.dispatchEvent('#l', 'mousedown');
        const href = await page.getAttribute('#l', 'href');
        return { pass: href === 'https://example.com/page', detail: 'href=' + href };
    });

    // 3. youtube.com/redirect link clicked on YouTube (relies on the 'www.youtube.com' literal).
    await test('decode-youtube-redirect', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<a id="l" href="https://www.youtube.com/redirect?event=video_description&q=https%3A%2F%2Fexample.net%2F">r</a>', { settings: { searchAsHome: false } }) });
        await page.goto('https://www.youtube.com/channel/x');
        await page.dispatchEvent('#l', 'mousedown');
        const href = await page.getAttribute('#l', 'href');
        return { pass: href === 'https://example.net/', detail: 'href=' + href };
    });

    // 4. Encrypted /goto links: W_jd store (plain + Symbol-wrapped) and data-lpage ancestor.
    await test('decode-goto-links', 'bug', async ({ page, serve }) => {
        const head = `<script>(function(){
            var a1 = new Array(33).fill(null); a1[17] = '/goto?url=CAESaaa'; a1[32] = [null, null, null, ['https://real.example/one']];
            var a2 = new Array(33).fill(null); a2[17] = '/goto?url=CAESbbb'; a2[32] = []; a2[32][11] = []; a2[32][11][7] = 'https://real.example/video';
            var holder = []; holder[Symbol()] = { Xr: a2 };
            window.W_jd = { k1: a1, k2: holder };
        })();</script>`;
        serve('https://www.google.com/', { body: doc('<a id="g1" href="/goto?url=CAESaaa">1</a><a id="g2" href="/goto?url=CAESbbb">2</a>' +
            '<div data-docid="d" data-lpage="https://lpage.example/x"><div><div><a id="g3" href="/goto?url=CAESccc">3</a></div></div></div>', { head }) });
        await page.goto('https://www.google.com/search?q=t');
        const out = [];
        for (const id of ['g1', 'g2', 'g3']) { await page.dispatchEvent('#' + id, 'mousedown'); out.push(await page.getAttribute('#' + id, 'href')); }
        const want = ['https://real.example/one', 'https://real.example/video', 'https://lpage.example/x'];
        return { pass: JSON.stringify(out) === JSON.stringify(want), detail: out.join(' , ') };
    });

    // 5. reCAPTCHA iframe on a third-party page: no gear / no Papyrus inside the widget.
    await test('recaptcha-iframe-untouched', 'bug', async ({ page, serve }) => {
        serve('https://www.google.com/recaptcha/', { body: doc('<div style="width:300px;height:74px">captcha</div>') });
        serve('https://shop.example/', { body: doc('<iframe id="f" src="https://www.google.com/recaptcha/api2/anchor?k=x" width="304" height="78"></iframe>', { inject: false }) });
        await page.goto('https://shop.example/');
        await sleep(1200);
        const f = page.frames().find((fr) => fr.url().includes('/recaptcha/'));
        const st = await f.evaluate(() => ({ gear: !!document.getElementById('pyt-gear-btn'), papyrus: document.documentElement.classList.contains('pyt-papyrus') }));
        return { pass: !st.gear && !st.papyrus, detail: JSON.stringify(st) };
    });

    // 6. Gmail with Trusted Types enforced: no exceptions, no gear over the UI, no Papyrus.
    await test('gmail-trusted-types', 'bug', async ({ page, serve }) => {
        serve('https://mail.google.com/', { body: doc('<div role="main">inbox</div>'), headers: { 'Content-Security-Policy': "require-trusted-types-for 'script'" } });
        await page.goto('https://mail.google.com/mail/u/0/');
        await sleep(1500);
        const st = await page.evaluate(() => ({ gear: !!document.getElementById('pyt-gear-btn'), papyrus: document.documentElement.classList.contains('pyt-papyrus') }));
        return { pass: !st.gear && !st.papyrus, detail: JSON.stringify(st) };
    });

    // 7. Google Search: gear present (SVG built correctly), Alt+S opens panel, blocklist count is right.
    await test('search-gear-and-blocklist-count', 'bug', async ({ page, serve }) => {
        serve('https://www.google.com/', { body: doc('<div id="rso"></div>', { settings: { presetSocialMedia: true, blockedSites: 'example.org\nnot-a-domain' } }) });
        await page.goto('https://www.google.com/search?q=t');
        await sleep(800);
        const gear = await page.evaluate(() => { const g = document.getElementById('pyt-gear-btn'); const s = g && g.querySelector('svg'); return !!(s && s.namespaceURI === 'http://www.w3.org/2000/svg' && s.querySelector('path')); });
        await page.keyboard.press('Alt+KeyS');
        await sleep(200);
        const st = await page.evaluate(() => ({ open: !!document.querySelector('#pyt-settings-overlay.active'), count: (document.getElementById('pyt-blocked-count') || {}).textContent }));
        // presets: facebook, instagram, youtube, tiktok, x, twitter (6) + example.org = 7 unique
        return { pass: gear && st.open && st.count === '7 domains blocked', detail: 'gear=' + gear + ' ' + JSON.stringify(st) };
    });

    // 8. macOS Option+S produces key "ß": the shortcut must use e.code too.
    await test('shortcut-uses-code', 'bug', async ({ page, serve }) => {
        serve('https://www.google.com/', { body: doc('<div id="rso"></div>') });
        await page.goto('https://www.google.com/search?q=t');
        await page.evaluate(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ß', code: 'KeyS', altKey: true, bubbles: true })));
        await sleep(150);
        const open = await page.evaluate(() => !!document.querySelector('#pyt-settings-overlay.active'));
        return { pass: open, detail: 'panel open=' + open };
    });

    // 9. Endless scroll must stay off on image search (udm=2) ...
    await test('endless-off-on-image-search', 'bug', async ({ page, serve }) => {
        serve('https://www.google.com/', { body: doc('<div id="center_col"><div id="rso"><div class="g">r</div></div></div><div style="height:3000px"></div>') });
        await page.goto('https://www.google.com/search?q=t&udm=2');
        await sleep(500);
        const on = await page.evaluate(() => !!document.querySelector('.pyt-endless-msg'));
        return { pass: !on, detail: 'endless active=' + on };
    });

    // 10. ... and continue from the current page (start=20 -> next request start=30).
    await test('endless-respects-start', 'bug', async ({ page, serve, requests }) => {
        serve('https://www.google.com/', { body: doc('<div id="center_col"><div id="rso"><div class="g">r</div></div></div><div style="height:4000px"></div>') });
        await page.goto('https://www.google.com/search?q=t&start=20');
        await sleep(400);
        await page.evaluate(() => window.scrollTo(0, 3500));
        await sleep(800);
        const next = requests.filter((u) => u.includes('/search?') && u !== 'https://www.google.com/search?q=t&start=20');
        const ok = next.length > 0 && /[?&]start=30(&|$)/.test(next[0]);
        return { pass: ok, detail: 'next=' + (next[0] || 'none') };
    });

    // 11. AI Mode (udm=50) URLs must not be "cleaned".
    await test('ai-mode-url-untouched', 'bug', async ({ page, serve }) => {
        serve('https://www.google.com/', { body: doc('<div id="rso"></div>') });
        const u = 'https://www.google.com/search?q=t&udm=50&aep=11&mstk=abc';
        await page.goto(u);
        await sleep(300);
        const now = page.url();
        return { pass: now === u, detail: now };
    });

    // 12. Old-UI module actually runs on www.youtube.com.
    await test('youtube-old-ui-runs', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-app></ytd-app>') });
        await page.goto('https://www.youtube.com/');
        await sleep(300);
        const ok = await page.evaluate(() => !!document.getElementById('__pyt_old_style_ui'));
        return { pass: ok, detail: 'old-ui style present=' + ok };
    });

    // 13. A user-initiated confirm dialog (Unsubscribe) must stay visible and must NOT be auto-confirmed.
    await test('confirm-dialog-not-auto-clicked', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<button id="unsub">Unsubscribe</button><ytd-popup-container></ytd-popup-container>' + PLAYER, { tail: VIDEO_SPY }) });
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk');
        await page.evaluate(() => { window.__confirmed = 0; document.getElementById('unsub').addEventListener('click', () => setTimeout(() => {
            document.querySelector('ytd-popup-container').insertAdjacentHTML('beforeend',
                '<tp-yt-paper-dialog id="dlg" opened style="display:block"><yt-confirm-dialog-renderer><div id="cancel-button"><button>Cancel</button></div><div id="confirm-button"><button id="cbtn">Unsubscribe</button></div></yt-confirm-dialog-renderer></tp-yt-paper-dialog>');
            document.getElementById('cbtn').addEventListener('click', () => window.__confirmed++);
        }, 100)); });
        await page.click('#unsub');
        await sleep(3000);
        const st = await page.evaluate(() => ({ confirmed: window.__confirmed, display: getComputedStyle(document.getElementById('dlg')).display }));
        return { pass: st.confirmed === 0 && st.display !== 'none', detail: JSON.stringify(st) };
    });

    // 14. The real "Still watching?" prompt (no cancel button, appears while idle, video paused) is answered.
    await test('still-watching-auto-continue', 'feature', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-popup-container></ytd-popup-container>' + PLAYER, { tail: VIDEO_SPY }) });
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk');
        await sleep(6500);   // user idle
        await page.evaluate(() => { window.__confirmed = 0; window.__vid.paused = true;
            document.querySelector('ytd-popup-container').insertAdjacentHTML('beforeend',
                '<tp-yt-paper-dialog id="dlg" opened style="display:block"><yt-confirm-dialog-renderer><div id="cancel-button" hidden></div><div id="confirm-button"><button id="cbtn">Yes</button></div></yt-confirm-dialog-renderer></tp-yt-paper-dialog>');
            document.getElementById('cbtn').addEventListener('click', () => window.__confirmed++); });
        await sleep(2500);
        const st = await page.evaluate(() => ({ confirmed: window.__confirmed, plays: window.__vid.plays }));
        return { pass: st.confirmed === 1 && st.plays >= 1, detail: JSON.stringify(st) };
    });

    // 15. Removing an anti-adblock nag must not delete YouTube's whole popup container.
    await test('nag-removal-keeps-popup-container', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-popup-container id="pc"><tp-yt-iron-dropdown id="menu"><a href="/premium">YouTube Premium</a></tp-yt-iron-dropdown></ytd-popup-container>' + PLAYER, { tail: VIDEO_SPY }) });
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk');
        await sleep(300);
        await page.evaluate(() => {
            (document.getElementById('pc') || document.body).insertAdjacentHTML('beforeend', '<tp-yt-paper-dialog id="nag" opened style="display:block"><ytd-enforcement-message-view-model class="ytd-enforcement-message-view-model">Ad blockers are not allowed <a href="/premium">Try Premium</a></ytd-enforcement-message-view-model></tp-yt-paper-dialog>');
            document.body.insertAdjacentHTML('beforeend', '<tp-yt-iron-overlay-backdrop opened></tp-yt-iron-overlay-backdrop>');
        });
        await sleep(1500);
        const st = await page.evaluate(() => ({ container: !!document.getElementById('pc'), menu: !!document.getElementById('menu'), nag: !!document.getElementById('nag'), backdrop: !!document.querySelector('tp-yt-iron-overlay-backdrop') }));
        return { pass: st.container && st.menu && !st.nag && !st.backdrop, detail: JSON.stringify(st) };
    });

    // 16. Opening a normal modal (Share) keeps its backdrop and does not resume a paused video.
    await test('share-dialog-backdrop-kept', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-popup-container id="pc"></ytd-popup-container>' + PLAYER, { tail: VIDEO_SPY }) });
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk');
        await sleep(300);
        await page.evaluate(() => {
            document.getElementById('pc').insertAdjacentHTML('beforeend', '<tp-yt-paper-dialog id="share" opened style="display:block"><yt-share-panel-renderer>Share</yt-share-panel-renderer></tp-yt-paper-dialog>');
            document.body.insertAdjacentHTML('beforeend', '<tp-yt-iron-overlay-backdrop opened></tp-yt-iron-overlay-backdrop>');
        });
        await sleep(1200);
        const st = await page.evaluate(() => ({ backdrop: !!document.querySelector('tp-yt-iron-overlay-backdrop'), plays: window.__vid.plays }));
        return { pass: st.backdrop && st.plays === 0, detail: JSON.stringify(st) };
    });

    // 17. /shorts/ID?feature=share -> /watch?v=ID (not "/watch?v=ID?feature=share").
    await test('shorts-redirect-url', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-app></ytd-app>') });
        await page.goto('https://www.youtube.com/shorts/abcdefghijk?feature=share');
        await page.waitForURL(/\/watch/, { timeout: 3000 }).catch(() => {});
        const u = page.url();
        return { pass: u === 'https://www.youtube.com/watch?v=abcdefghijk', detail: u };
    });

    // 18. YouTube Music home must not be replaced by the YouTube search page.
    await test('music-no-search-home', 'bug', async ({ page, serve }) => {
        serve('https://music.youtube.com/', { body: doc('<ytmusic-app>music</ytmusic-app>') });
        await page.goto('https://music.youtube.com/');
        await sleep(1300);
        const on = await page.evaluate(() => document.documentElement.classList.contains('pyt-search-home'));
        return { pass: !on, detail: 'search-home on music=' + on };
    });

    // 19. YouTube Music: the default video speed must not be forced on songs.
    await test('music-no-default-speed', 'bug', async ({ page, serve }) => {
        serve('https://music.youtube.com/', { body: doc(PLAYER, { tail: VIDEO_SPY, settings: { defaultSpeed: 1.5 } }) });
        await page.goto('https://music.youtube.com/watch?v=abcdefghijk');
        await sleep(2600);
        const rate = await page.evaluate(() => document.querySelector('video').playbackRate);
        return { pass: rate === 1, detail: 'rate=' + rate };
    });

    // 20. Grid: choosing 3 columns must never produce 4 on mid-size screens.
    await test('grid-3-columns', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-browse page-subtype="home"><ytd-rich-grid-renderer id="g"></ytd-rich-grid-renderer></ytd-browse>', { settings: { gridColumns: 3, searchAsHome: false } }) });
        await page.goto('https://www.youtube.com/');
        await sleep(300);
        const v = await page.evaluate(() => getComputedStyle(document.getElementById('g')).getPropertyValue('--ytd-rich-grid-items-per-row').trim());
        return { pass: v === '3', detail: 'items-per-row=' + v + ' @1300px' };
    });

    // 21. After an ad: user's speed, mute state and volume come back.
    await test('ad-restores-speed-mute-volume', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc(PLAYER, { tail: VIDEO_SPY }) });
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk');
        await sleep(400);
        await page.evaluate(() => { const v = document.querySelector('video'); const mp = document.getElementById('movie_player');
            mp.getPlaybackRate = () => 1.5; v.playbackRate = 1.5; v.volume = 0.8; v.muted = false; window.__vid.paused = false;
            v.playbackRate = 1; mp.classList.add('ad-showing'); });   // YouTube resets speed to 1x for the ad
        await sleep(1200);
        const during = await page.evaluate(() => { const v = document.querySelector('video'); return { rate: v.playbackRate, muted: v.muted }; });
        await page.evaluate(() => document.getElementById('movie_player').classList.remove('ad-showing'));
        await sleep(1200);
        const after = await page.evaluate(() => { const v = document.querySelector('video'); return { rate: v.playbackRate, muted: v.muted, volume: v.volume }; });
        const ok = during.rate === 16 && during.muted && after.rate === 1.5 && !after.muted && after.volume === 0.8;
        return { pass: ok, detail: 'during=' + JSON.stringify(during) + ' after=' + JSON.stringify(after) };
    });

    // 22. A leftover survey/pie-countdown node outside an ad must not seek/speed/mute the real video.
    await test('no-seek-without-ad', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<div id="movie_player" class="html5-video-player"><video class="html5-main-video"></video><div class="ytp-ad-timed-pie-countdown-container" style="display:none"></div></div>', { tail: VIDEO_SPY }) });
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk');
        await sleep(1500);
        const st = await page.evaluate(() => { const v = document.querySelector('video'); return { t: window.__vid.t, rate: v.playbackRate, muted: v.muted }; });
        return { pass: st.t === 10 && st.rate === 1 && !st.muted, detail: JSON.stringify(st) };
    });

    // 23. SponsorBlock: skip valid segments, ignore segments submitted for a different video length.
    await test('sponsorblock-duration-check', 'bug', async ({ page, serve }) => {
        let catsSeen = '';
        serve('https://sponsor.ajay.app/', (u) => { catsSeen = decodeURIComponent((u.split('categories=')[1] || '')); return { contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' },
            body: JSON.stringify([{ videoID: 'abcdefghijk', segments: [
                { segment: [10, 20], category: 'sponsor', UUID: 'a', videoDuration: 600, actionType: 'skip', votes: 0 },
                { segment: [30, 40], category: 'sponsor', UUID: 'b', videoDuration: 300, actionType: 'skip', votes: 0 }] }]) }; });
        serve('https://www.youtube.com/', { body: doc(PLAYER, { tail: VIDEO_SPY }) });
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk');
        await page.evaluate(() => { window.__vid.dur = 600; window.__vid.paused = false; });
        await sleep(1500);
        const r1 = await page.evaluate(() => { window.__vid.t = 12; document.querySelector('video').dispatchEvent(new Event('timeupdate')); return window.__vid.t; });
        const r2 = await page.evaluate(() => { window.__vid.t = 32; document.querySelector('video').dispatchEvent(new Event('timeupdate')); return window.__vid.t; });
        return { pass: r1 === 20 && r2 === 32, detail: 'after t=12 -> ' + r1 + ', after t=32 -> ' + r2 + ' | categories=' + catsSeen };
    });

    // 24. Papyrus: never on icon-font glyphs.
    await test('papyrus-skips-icon-fonts', 'bug', async ({ page, serve }) => {
        serve('https://www.google.com/', { body: doc('<p id="txt">hello</p><span id="mi" class="material-icons">search</span><i id="gs" class="google-symbols">close</i>', { head: '<style>.material-icons{font-family:"Material Icons"}.google-symbols{font-family:"Google Symbols"}</style>' }) });
        await page.goto('https://www.google.com/search?q=t');
        await sleep(300);
        const st = await page.evaluate(() => ({ txt: getComputedStyle(document.getElementById('txt')).fontFamily, mi: getComputedStyle(document.getElementById('mi')).fontFamily, gs: getComputedStyle(document.getElementById('gs')).fontFamily }));
        const ok = /Papyrus/.test(st.txt) && !/Papyrus/.test(st.mi) && !/Papyrus/.test(st.gs);
        return { pass: ok, detail: JSON.stringify(st) };
    });

    // 25. Live-chat iframe on a watch page: the suite must not run a second copy inside it.
    await test('live-chat-iframe-skipped', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/live_chat', { body: doc('<yt-live-chat-app>chat</yt-live-chat-app>') });
        serve('https://www.youtube.com/', { body: doc(PLAYER + '<iframe src="https://www.youtube.com/live_chat?v=abcdefghijk"></iframe>', { tail: VIDEO_SPY }) });
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk');
        await sleep(800);
        const f = page.frames().find((fr) => fr.url().includes('/live_chat'));
        const st = await f.evaluate(() => ({ suiteCss: !!document.getElementById('__privacy_yt_suite_styles'), papyrus: document.documentElement.classList.contains('pyt-papyrus') }));
        return { pass: !st.suiteCss && !st.papyrus, detail: JSON.stringify(st) };
    });

    // 26. Embedded player on a third-party site still gets ad handling (suite CSS present).
    await test('embed-iframe-gets-ad-handling', 'feature', async ({ page, serve }) => {
        serve('https://www.youtube.com/embed/', { body: doc(PLAYER, { tail: VIDEO_SPY }) });
        serve('https://blog.example/', { body: doc('<iframe src="https://www.youtube.com/embed/abcdefghijk"></iframe>', { inject: false }) });
        await page.goto('https://blog.example/');
        await sleep(800);
        const f = page.frames().find((fr) => fr.url().includes('/embed/'));
        const st = await f.evaluate(() => ({ suiteCss: !!document.getElementById('__privacy_yt_suite_styles') }));
        return { pass: st.suiteCss, detail: JSON.stringify(st) };
    });

    // 27. Search-only home: has navigation links, pauses a still-playing (miniplayer) video.
    await test('search-home-nav-and-pause', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-app></ytd-app>' + PLAYER, { tail: VIDEO_SPY }) });
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk');
        await sleep(400);
        await page.evaluate(() => { window.__vid.paused = false; history.pushState({}, '', '/'); document.dispatchEvent(new CustomEvent('yt-navigate-finish')); });
        await sleep(1300);
        const st = await page.evaluate(() => ({ home: !!document.getElementById('pyt-home-search'), links: document.querySelectorAll('#pyt-home-search a[href]').length, paused: window.__vid.paused }));
        return { pass: st.home && st.links >= 3 && st.paused, detail: JSON.stringify(st) };
    });

    // 28. Region setter must not reload embedded players (frames).
    await test('region-setter-not-in-frames', 'bug', async ({ page, serve, requests }) => {
        serve('https://www.youtube.com/embed/', { body: doc(PLAYER, { settings: { regionEnabled: true, region: 'GB' } }) });
        serve('https://blog.example/', { body: doc('<iframe src="https://www.youtube.com/embed/abcdefghijk"></iframe>', { inject: false }) });
        await page.goto('https://blog.example/');
        await sleep(800);
        const reloads = requests.filter((u) => u.includes('/embed/') && u.includes('gl=GB')).length;
        return { pass: reloads === 0, detail: 'embed reloads with gl=GB: ' + reloads };
    });

    // 29. Channel trailer: autoplay right after a navigation click is paused; a play you start on the trailer is not.
    await test('trailer-pause-target-aware', 'feature', async ({ page, serve }) => {
        const TRAILER_SPY = '<script>(function(){ var v = document.getElementById("tv"); var st = window.__tv = { paused: true, pauses: 0 };'
            + 'Object.defineProperty(v, "paused", { get: function(){ return st.paused; } });'
            + 'v.play = function(){ st.paused = false; v.dispatchEvent(new Event("play")); return Promise.resolve(); };'
            + 'v.pause = function(){ st.pauses++; st.paused = true; }; })();</script>';
        serve('https://www.youtube.com/@chan', { body: doc('<ytd-app><button id="nav">Channel</button>'
            + '<ytd-channel-video-player-renderer><div id="tp"><video id="tv"></video><button id="tplay">Play</button></div></ytd-channel-video-player-renderer></ytd-app>',
            { settings: { disableAutoplay: true, hoverPreviewBlock: false }, tail: TRAILER_SPY }) });
        await page.goto('https://www.youtube.com/@chan');
        await sleep(300);
        await page.click('#nav');                                        // the click that "opened the channel"
        await page.evaluate(() => document.getElementById('tv').play());   // trailer autoplays right after
        await sleep(100);
        const afterNav = await page.evaluate(() => window.__tv.paused);
        await page.click('#tplay');                                      // you press play on the trailer itself
        await page.evaluate(() => document.getElementById('tv').play());
        await sleep(100);
        const afterOwn = await page.evaluate(() => window.__tv.paused);
        return { pass: afterNav === true && afterOwn === false, detail: JSON.stringify({ pausedAfterNavClick: afterNav, pausedAfterOwnClick: afterOwn }) };
    });

    await browser.close();
    const w = Math.max(...results.map((r) => r.name.length));
    let fails = 0;
    for (const r of results) {
        if (!r.pass) fails++;
        console.log((r.pass ? 'PASS ' : 'FAIL ') + r.name.padEnd(w) + '  [' + r.kind + ']  ' + r.detail);
    }
    console.log('\n' + (results.length - fails) + '/' + results.length + ' passed');
})();
