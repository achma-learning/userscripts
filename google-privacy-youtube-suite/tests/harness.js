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
// Kinds: 'bug' = a defect (of 3.7.0, or from 30 on of 4.1.0) that must stay fixed; 'feature' =
// behaviour that must keep working.
// Results on all 38: 3.7.0 2/38 (1/29 on checks 1-29), 4.1.0 30/38, 4.2.0 38/38.
// Checks 39-41 (YouTube link cleaning) are 4.3.0's: 4.2.0 gives 38/41, 4.3.0 41/41.
// Checks 42-47 (region by country name, link-proof hostnames) are 4.4.0's, check 48 (top Save button) is 4.4.1's,
// check 49 (hide AI features) is 4.5.0's.
const { chromium } = require('playwright');
const fs = require('fs');

const SRC = fs.readFileSync(process.argv[2], 'utf8');
const ONLY = process.argv[3] ? new RegExp(process.argv[3]) : null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const INLINE_US = '<script>' + SRC.replace(/<\/script/gi, '<\\/script') + '</script>';

// ---------- stub page builders ----------
function doc(body, opts = {}) {
    const pre = opts.settings
        ? '<script>localStorage.setItem("__pyt_suite_settings__",' + JSON.stringify(JSON.stringify(Object.assign({ settingsVersion: 3 }, opts.settings))) + ');</script>'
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
        serve('https://www.google.com/recaptcha/', { body: doc('<div style="width:300px;height:74px">captcha</div>', { settings: { papyrusFont: true } }) });
        serve('https://shop.example/', { body: doc('<iframe id="f" src="https://www.google.com/recaptcha/api2/anchor?k=x" width="304" height="78"></iframe>', { inject: false }) });
        await page.goto('https://shop.example/');
        await sleep(1200);
        const f = page.frames().find((fr) => fr.url().includes('/recaptcha/'));
        const st = await f.evaluate(() => ({ gear: !!document.getElementById('pyt-gear-btn'), papyrus: document.documentElement.classList.contains('pyt-papyrus') }));
        return { pass: !st.gear && !st.papyrus, detail: JSON.stringify(st) };
    });

    // 6. Gmail with Trusted Types enforced: no exceptions, no gear over the UI, no Papyrus.
    await test('gmail-trusted-types', 'bug', async ({ page, serve }) => {
        serve('https://mail.google.com/', { body: doc('<div role="main">inbox</div>', { settings: { papyrusFont: true } }), headers: { 'Content-Security-Policy': "require-trusted-types-for 'script'" } });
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

    // 12. Old-UI module actually runs on www.youtube.com (when chosen: opt-in since 4.2.0).
    await test('youtube-old-ui-runs', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-app></ytd-app>', { settings: { oldYouTubeUI: true } }) });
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
        serve('https://www.google.com/', { body: doc('<p id="txt">hello</p><span id="mi" class="material-icons">search</span><i id="gs" class="google-symbols">close</i>', { settings: { papyrusFont: true }, head: '<style>.material-icons{font-family:"Material Icons"}.google-symbols{font-family:"Google Symbols"}</style>' }) });
        await page.goto('https://www.google.com/search?q=t');
        await sleep(300);
        const st = await page.evaluate(() => ({ txt: getComputedStyle(document.getElementById('txt')).fontFamily, mi: getComputedStyle(document.getElementById('mi')).fontFamily, gs: getComputedStyle(document.getElementById('gs')).fontFamily }));
        const ok = /Papyrus/.test(st.txt) && !/Papyrus/.test(st.mi) && !/Papyrus/.test(st.gs);
        return { pass: ok, detail: JSON.stringify(st) };
    });

    // 25. Live-chat iframe on a watch page: the suite must not run a second copy inside it.
    await test('live-chat-iframe-skipped', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/live_chat', { body: doc('<yt-live-chat-app>chat</yt-live-chat-app>', { settings: { papyrusFont: true } }) });
        serve('https://www.youtube.com/', { body: doc(PLAYER + '<iframe src="https://www.youtube.com/live_chat?v=abcdefghijk"></iframe>', { tail: VIDEO_SPY, settings: { papyrusFont: true } }) });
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

    // ---------- 4.2.0 ----------
    // A Google results page for the endless-scroll checks: 3 results, the top block (ads), the bottom
    // block (related searches + Google's pager, as on today's google.com).
    function serp(n, o = {}) {
        const res = [1, 2, 3].map((i) => '<div class="g"><a href="https://site' + n + '-' + i + '.example/"><h3>Result ' + n + '.' + i + '</h3></a></div>').join('');
        const pager = '<div role="navigation"><table class="AaVjTc" role="presentation"><tbody><tr>'
            + (o.prev ? '<td><a id="pnprev" href="' + o.prev + '">Previous</a></td>' : '') + '<td>' + n + '</td>'
            + (o.next ? '<td><a id="pnnext" href="' + o.next + '">Next</a></td>' : '') + '</tr></tbody></table></div>';
        return '<div id="center_col"><div id="taw"><div id="tads">ad ' + n + '</div></div><div id="res"><div id="search"><div id="rso">' + res
            + '<div style="height:' + (o.spacer === undefined ? 1500 : o.spacer) + 'px"></div>' + (o.extraRso || '') + '</div></div></div>'
            + '<div id="botstuff"><div id="bres">related ' + n + '</div>' + pager + '</div></div>';
    }

    // 30. The old layout (it can empty the comments and recommendations columns) is off unless chosen.
    await test('youtube-old-ui-off-by-default', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-app></ytd-app>') });
        await page.goto('https://www.youtube.com/');
        await sleep(300);
        const on = await page.evaluate(() => !!document.getElementById('__pyt_old_style_ui'));
        return { pass: !on, detail: 'old-ui style present=' + on };
    });

    // 31. "Enable on YouTube" off: no styles, no home takeover, links left alone; Alt+S still opens the panel.
    await test('youtube-disabled-leaves-page-alone', 'feature', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-app></ytd-app><a id="l" href="https://www.youtube.com/redirect?q=https%3A%2F%2Fexample.net%2F">r</a>', { settings: { youtubeEnabled: false } }) });
        await page.goto('https://www.youtube.com/');
        await sleep(1300);
        await page.dispatchEvent('#l', 'mousedown');
        const st = await page.evaluate(() => ({ suiteCss: !!document.getElementById('__privacy_yt_suite_styles'), oldUi: !!document.getElementById('__pyt_old_style_ui'),
            home: document.documentElement.classList.contains('pyt-search-home') || !!document.getElementById('pyt-home-search'),
            href: document.getElementById('l').getAttribute('href') }));
        await page.keyboard.press('Alt+KeyS');
        await sleep(200);
        st.panel = await page.evaluate(() => !!document.querySelector('#pyt-settings-overlay.active'));
        const ok = !st.suiteCss && !st.oldUi && !st.home && /\/redirect\?/.test(st.href) && st.panel;
        return { pass: ok, detail: JSON.stringify(st) };
    });

    // 32-33. Watch page: comments and recommendations show by default; focus mode hides only the
    // recommendations; comments have their own switch.
    const WATCH = '<ytd-app><ytd-watch-flexy><div id="primary" class="ytd-watch-flexy">' + PLAYER + '<ytd-comments id="comments">comments</ytd-comments></div>'
        + '<div id="secondary" class="ytd-watch-flexy"><div id="related">recommendations</div></div></ytd-watch-flexy></ytd-app>';
    const shown = () => ({ comments: getComputedStyle(document.getElementById('comments')).display !== 'none', recs: getComputedStyle(document.getElementById('secondary')).display !== 'none' });
    await test('watch-comments-and-recs-by-default', 'bug', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc(WATCH, { tail: VIDEO_SPY }) });
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk');
        await sleep(500);
        const st = await page.evaluate(shown);
        return { pass: st.comments && st.recs, detail: JSON.stringify(st) };
    });
    await test('focus-mode-hides-only-recs', 'feature', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc(WATCH, { tail: VIDEO_SPY, settings: { focusMode: true } }) });
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk');
        await sleep(500);
        const focus = await page.evaluate(shown);
        await page.keyboard.press('Alt+KeyS'); await sleep(150);          // panel: tick "Hide Comments", Esc saves
        await page.evaluate(() => { document.getElementById('pyt-hide-comments').checked = true; });
        await page.keyboard.press('Escape'); await sleep(300);
        const hidden = await page.evaluate(shown);
        const ok = focus.comments && !focus.recs && !hidden.comments;
        return { pass: ok, detail: 'focus=' + JSON.stringify(focus) + ' +hideComments=' + JSON.stringify(hidden) };
    });

    // 34. Papyrus is opt-in: the normal fonts by default.
    await test('papyrus-off-by-default', 'feature', async ({ page, serve }) => {
        serve('https://www.google.com/', { body: doc('<p id="txt">hello</p><div id="rso"></div>') });
        await page.goto('https://www.google.com/search?q=t');
        await sleep(300);
        const st = await page.evaluate(() => ({ cls: document.documentElement.classList.contains('pyt-papyrus'), font: getComputedStyle(document.getElementById('txt')).fontFamily }));
        return { pass: !st.cls && !/Papyrus/.test(st.font), detail: JSON.stringify(st) };
    });

    // 35. Google Maps: even with Papyrus on, its icon font (obfuscated class) is left alone.
    await test('maps-icons-untouched', 'bug', async ({ page, serve }) => {
        serve('https://www.google.com/maps', { body: doc('<span id="ic" class="Xq7bZ">directions</span><p id="txt">Paris</p>', { settings: { papyrusFont: true }, head: '<style>.Xq7bZ{font-family:"Google Symbols"}</style>' }) });
        await page.goto('https://www.google.com/maps/place/Paris');
        await sleep(500);
        const st = await page.evaluate(() => ({ cls: document.documentElement.classList.contains('pyt-papyrus'), icon: getComputedStyle(document.getElementById('ic')).fontFamily,
            text: getComputedStyle(document.getElementById('txt')).fontFamily, gear: !!document.getElementById('pyt-gear-btn') }));
        return { pass: !st.cls && !/Papyrus/.test(st.icon) && !/Papyrus/.test(st.text) && !st.gear, detail: JSON.stringify(st) };
    });

    // 36. One-time reset of the old defaults: a saved 4.1 config (Papyrus + focus on) comes back off;
    //     turning Papyrus on again is kept (the save records version 3, so the reset never repeats).
    await test('settings-migration-v3', 'feature', async ({ page, serve }) => {
        let loads = 0;
        serve('https://www.google.com/', () => ({ body: doc('<p id="txt">hello</p><div id="rso"></div>', loads++ === 0 ? { settings: { settingsVersion: 2, papyrusFont: true, focusMode: true } } : {}) }));
        await page.goto('https://www.google.com/search?q=t');
        await sleep(300);
        const first = await page.evaluate(() => document.documentElement.classList.contains('pyt-papyrus'));
        await page.keyboard.press('Alt+KeyP');
        await sleep(150);
        const saved = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('__pyt_suite_settings__')); return { v: s.settingsVersion, papyrus: s.papyrusFont, focus: s.focusMode }; });
        await page.goto('https://www.google.com/search?q=t2');
        await sleep(300);
        const after = await page.evaluate(() => document.documentElement.classList.contains('pyt-papyrus'));
        const ok = first === false && saved.v === 3 && saved.papyrus === true && saved.focus === false && after === true;
        return { pass: ok, detail: 'papyrus on load=' + first + ' saved=' + JSON.stringify(saved) + ' after reload=' + after };
    });

    // 37. Endless scroll keeps going page after page (4.1.0 stopped after one) and stops at the last.
    await test('endless-loads-continuously', 'bug', async ({ page, serve, requests }) => {
        serve((u) => /[?&]start=10(&|$)/.test(u), { body: doc(serp(2, { prev: '/search?q=t', next: '/search?q=t&start=20' }), { inject: false }) });
        serve((u) => /[?&]start=20(&|$)/.test(u), { body: doc(serp(3, { prev: '/search?q=t&start=10', next: '/search?q=t&start=30' }), { inject: false }) });
        serve((u) => /[?&]start=30(&|$)/.test(u), { body: doc(serp(4, { prev: '/search?q=t&start=20' }), { inject: false }) });
        serve('https://www.google.com/', { body: doc(serp(1, { next: '/search?q=t&start=10' })) });
        await page.goto('https://www.google.com/search?q=t');
        await sleep(400);
        for (let i = 0; i < 6; i++) { await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await sleep(500); }
        const asked = (n) => requests.filter((u) => u.startsWith('https://www.google.com/search?') && new RegExp('[?&]start=' + n + '(&|$)').test(u)).length;
        const got = { s10: asked(10), s20: asked(20), s30: asked(30), s40: asked(40) };
        const st = await page.evaluate(() => {
            const col = document.getElementById('center_col');
            return {
                results: document.querySelectorAll('.g').length,
                dividers: Array.from(document.querySelectorAll('.pyt-page-divider a')).map((a) => a.textContent + ' ' + new URL(a.href).search).join(', '),
                lastBlock: col.lastElementChild.id + ':' + (col.lastElementChild.textContent.match(/related \d/) || [''])[0],
                pager: Array.from(document.querySelectorAll('a#pnnext, a#pnprev')).map((a) => a.id + '=' + a.getAttribute('href')).join(' '),
                ads: document.querySelectorAll('#tads').length,
            };
        });
        const ok = got.s10 === 1 && got.s20 === 1 && got.s30 === 1 && got.s40 === 0 && st.results === 12
            && st.dividers === 'Page 2 ?q=t&start=10, Page 3 ?q=t&start=20, Page 4 ?q=t&start=30'
            && st.lastBlock === 'botstuff:related 1' && st.pager === 'pnprev=/search?q=t&start=20' && st.ads === 1;
        return { pass: ok, detail: JSON.stringify(got) + ' ' + JSON.stringify(st) };
    });

    // 38. Added pages get their thumbnails: Google's _setImagesSrc data: images and google.ldi URLs
    //     (Google image hosts only), filled into that page and not into page 1's same-id images.
    //     A short first page continues by itself, without a scroll.
    await test('endless-fills-thumbnails', 'feature', async ({ page, serve }) => {
        const scripts = String.raw`<script>(function(){var s='data:image/png;base64,iVBORw0KGgo\x3d';var ii=['dimg_1'];_setImagesSrc(ii,s);})();</script>`
            + String.raw`<script>google.ldi={"dimg_2":"https://encrypted-tbn0.gstatic.com/images?q=tbn:abc&s","dimg_3":"https://tracker.example/p.png"};</script>`;
        const imgs2 = '<img id="dimg_1"><img id="dimg_2"><img id="dimg_3"><img id="dimg_4" data-src="https://encrypted-tbn1.gstatic.com/images?q=tbn:zzz">';
        serve((u) => /[?&]start=10(&|$)/.test(u), { body: doc(serp(2, { prev: '/search?q=t', extraRso: imgs2 }), { inject: false, tail: scripts }) });
        serve('https://www.google.com/', { body: doc(serp(1, { next: '/search?q=t&start=10', spacer: 0, extraRso: '<img id="dimg_1" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=">' })) });
        await page.goto('https://www.google.com/search?q=t');
        await sleep(1200);
        const st = await page.evaluate(() => {
            const p2 = document.getElementById('pyt_page_2');
            const src = (sel) => { const el = p2 && p2.querySelector(sel); return el ? el.getAttribute('src') : 'missing'; };
            return { d1: src('#dimg_1'), d2: src('#dimg_2'), d3: src('#dimg_3'), d4: src('#dimg_4'), page1: document.querySelector('#rso img#dimg_1').getAttribute('src') };
        });
        const ok = st.d1 === 'data:image/png;base64,iVBORw0KGgo=' && st.d2 === 'https://encrypted-tbn0.gstatic.com/images?q=tbn:abc&s'
            && st.d3 === null && st.d4 === 'https://encrypted-tbn1.gstatic.com/images?q=tbn:zzz' && st.page1 === 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
        return { pass: ok, detail: JSON.stringify(st) };
    });

    // ---------- 4.3.0: YouTube link cleaning (pp = your search as base64 protobuf, si, feature) ----------
    // 39. They come off video, playlist and channel links, and nothing else does: t, list, index and
    //     ab_channel stay, other sites' links and other YouTube pages (/signin) are not touched, and a
    //     relative href stays relative (the Shorts CSS matches a[href^="/shorts"]). Links YouTube writes
    //     later (a new result, a recycled item) are cleaned too, and a link inside a shadow root, which
    //     no document-level observer sees, at the moment it is pressed.
    await test('youtube-clean-links-hrefs', 'feature', async ({ page, serve }) => {
        const cases = [
            ['a1', '/watch?v=dHp0Qwng0eE&pp=ygUBdA%3D%3D', '/watch?v=dHp0Qwng0eE'],
            ['a2', '/watch?v=abcdefghijk&list=PLx&index=2&pp=iAQB&t=42s', '/watch?v=abcdefghijk&list=PLx&index=2&t=42s'],
            ['a3', 'https://www.youtube.com/watch?pp=X&v=abcdefghijk#c', 'https://www.youtube.com/watch?v=abcdefghijk#c'],
            ['a4', 'https://youtu.be/abcdefghijk?si=SHAREID&t=5', 'https://youtu.be/abcdefghijk?t=5'],
            ['a5', '/playlist?list=PLx&si=SHAREID&feature=shared', '/playlist?list=PLx'],
            ['a6', '/watch?v=abcdefghijk&ab_channel=Chan&pp=X', '/watch?v=abcdefghijk&ab_channel=Chan'],
            ['ext', 'https://shop.example/item?feature=red&si=1&pp=2', 'https://shop.example/item?feature=red&si=1&pp=2'],
            ['sign', '/signin?next=%2F&feature=sign_in_button', '/signin?next=%2F&feature=sign_in_button'],
            ['sh', '/shorts/abcdefghijk?pp=ygUBdA%3D%3D', '/shorts/abcdefghijk'],
            ['rec', '/watch?v=abcdefghijk', '/watch?v=yyyyyyyyyyy'],
            ['dyn', null, '/watch?v=zzzzzzzzzzz'],
        ];
        const link = (id, h) => '<a id="' + id + '" href="' + h.replace(/&/g, '&amp;') + '">' + id + '</a>';
        const body = cases.filter((c) => c[1] && c[0] !== 'sh').map((c) => link(c[0], c[1])).join('')
            + '<ytd-video-renderer id="vr">' + link('sh', cases.find((c) => c[0] === 'sh')[1]) + '</ytd-video-renderer>';
        serve('https://www.youtube.com/', { body: doc(body) });
        await page.goto('https://www.youtube.com/results?search_query=t');
        await sleep(300);
        const st = await page.evaluate((ids) => {
            document.body.insertAdjacentHTML('beforeend', '<a id="dyn" href="/watch?v=zzzzzzzzzzz&amp;pp=Q">new result</a>');
            document.getElementById('rec').setAttribute('href', '/watch?v=yyyyyyyyyyy&pp=R');   // YouTube reusing an item
            const host = document.body.appendChild(document.createElement('div'));
            const sa = host.attachShadow({ mode: 'open' }).appendChild(document.createElement('a'));
            sa.setAttribute('href', '/watch?v=sssssssssss&pp=S');
            return new Promise((res) => setTimeout(() => {
                const shadowBefore = sa.getAttribute('href');
                sa.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, composed: true }));
                res({
                    hrefs: ids.map((id) => document.getElementById(id).getAttribute('href')),
                    shadow: [shadowBefore, sa.getAttribute('href')],
                    copied: document.getElementById('a1').href,                     // what "Copy link address" gives
                    shortsHidden: getComputedStyle(document.getElementById('vr')).display === 'none',
                });
            }, 50));
        }, cases.map((c) => c[0]));
        const bad = cases.map((c, i) => [c, st.hrefs[i]]).filter((p) => p[1] !== p[0][2]).map((p) => p[0][0] + '=' + p[1]);
        const ok = !bad.length && st.shadow[0] === '/watch?v=sssssssssss&pp=S' && st.shadow[1] === '/watch?v=sssssssssss'
            && st.copied === 'https://www.youtube.com/watch?v=dHp0Qwng0eE' && st.shortsHidden;
        return { pass: ok, detail: (bad.length ? 'wrong: ' + bad.join(' , ') : 'all ' + cases.length + ' hrefs right')
            + ' | shadow ' + st.shadow.join(' -> ') + ' | copied ' + st.copied + ' | shortsHidden=' + st.shortsHidden };
    });

    // 40. The address bar loses them too: on load, and on YouTube's own navigations. A left click
    //     never uses the href: YouTube's router pushState()s a URL from its own data. The history state
    //     passes through untouched (YouTube reads it back on Back/Forward). A pushState the hook did not
    //     see (one saved before the suite ran, here another frame's) is cleaned at yt-navigate-finish.
    await test('youtube-clean-links-address-bar', 'feature', async ({ page, serve }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-app></ytd-app>') });
        await page.goto('https://www.youtube.com/watch?v=dHp0Qwng0eE&pp=ygUBdA%3D%3D');
        await sleep(300);
        const onLoad = page.url();
        const st = await page.evaluate(() => {
            const out = {};
            history.pushState({ endpoint: 'e1' }, '', '/watch?v=abcdefghijk&pp=ygUBdA%3D%3D&t=42s');
            out.pushed = location.href;
            history.replaceState({ endpoint: 'e2' }, '', 'https://www.youtube.com/watch?si=S&v=abcdefghijk&feature=shared');
            out.replaced = location.href; out.state = history.state && history.state.endpoint;
            const f = document.body.appendChild(document.createElement('iframe'));
            f.contentWindow.History.prototype.pushState.call(history, { endpoint: 'e3' }, '', '/watch?v=bbbbbbbbbbb&pp=Z');
            out.unhooked = location.href;
            document.dispatchEvent(new CustomEvent('yt-navigate-finish'));
            out.afterFinish = location.href; out.state3 = history.state && history.state.endpoint;
            return out;
        });
        await page.evaluate(() => history.back());
        await sleep(300);
        const back = await page.evaluate(() => ({ url: location.href, state: history.state && history.state.endpoint }));
        const Y = 'https://www.youtube.com/watch?v=';
        const ok = onLoad === Y + 'dHp0Qwng0eE' && st.pushed === Y + 'abcdefghijk&t=42s' && st.replaced === Y + 'abcdefghijk' && st.state === 'e2'
            && /pp=Z/.test(st.unhooked) && st.afterFinish === Y + 'bbbbbbbbbbb' && st.state3 === 'e3'
            && back.url === Y + 'abcdefghijk' && back.state === 'e2';
        return { pass: ok, detail: 'load=' + onLoad + ' ' + JSON.stringify(st) + ' back=' + JSON.stringify(back) };
    });

    // 41. Off means off ("Clean YouTube Links" off, or the whole YouTube side off): pp stays in the href
    //     and in the address bar. Switching it on in the panel cleans both at once, without a reload.
    await test('youtube-clean-links-off-and-live', 'feature', async ({ page, serve }) => {
        const W = '/watch?v=abcdefghijk&pp=ygUBdA%3D%3D';
        const body = '<ytd-app></ytd-app><a id="l" href="' + W.replace(/&/g, '&amp;') + '">v</a>';
        serve('https://www.youtube.com/', { body: doc(body, { settings: { cleanYouTubeLinks: false } }) });
        serve('https://m.youtube.com/', { body: doc(body, { settings: { youtubeEnabled: false } }) });
        const look = () => page.evaluate((w) => {
            history.pushState({}, '', w);
            document.dispatchEvent(new CustomEvent('yt-navigate-finish'));
            document.getElementById('l').dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
            return { href: document.getElementById('l').getAttribute('href'), url: location.pathname + location.search };
        }, W);
        const st = {};
        await page.goto('https://m.youtube.com/results?search_query=t');
        await sleep(300);
        st.youtubeOff = await look();
        await page.goto('https://www.youtube.com/results?search_query=t');
        await sleep(300);
        st.off = await look();
        await page.keyboard.press('Alt+KeyS');
        await sleep(200);
        await page.evaluate(() => { document.getElementById('pyt-clean-yt-links').checked = true; document.getElementById('pyt-settings-close').click(); });
        await sleep(100);
        st.on = await page.evaluate(() => ({ href: document.getElementById('l').getAttribute('href'), url: location.pathname + location.search,
            saved: JSON.parse(localStorage.getItem('__pyt_suite_settings__')).cleanYouTubeLinks }));
        const ok = st.youtubeOff.href === W && st.youtubeOff.url === W && st.off.href === W && st.off.url === W
            && st.on.href === '/watch?v=abcdefghijk' && st.on.url === '/watch?v=abcdefghijk' && st.on.saved === true;
        return { pass: ok, detail: JSON.stringify(st) };
    });

    // ---------- 4.4.0: region override by country name or code ----------
    const REGION_STUB = '<div id="rso"></div>';
    const openPanel = async (page) => { await page.keyboard.press('Alt+KeyS'); await page.waitForSelector('#pyt-settings-overlay.active'); };
    const savedSettings = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('__pyt_suite_settings__') || '{}'));

    // 42. The field takes a name or a code, in any spelling, and in the browser's languages (here French
    //     and Arabic). Exact names only: "Niger" is not Nigeria. Codes the browser names that are not
    //     countries (ZZ, EU), and retired ones (DD), are refused.
    await test('region-name-or-code', 'feature', async ({ ctx, page, serve }) => {
        await ctx.addInitScript(() => Object.defineProperty(navigator, 'languages', { get: () => ['fr-FR', 'ar'] }));
        serve('https://www.google.com/', { body: doc(REGION_STUB) });
        await page.goto('https://www.google.com/');
        await openPanel(page);
        const cases = { MA: 'MA', ma: 'MA', Morocco: 'MA', ' morocco ': 'MA', 'Morocco (MA)': 'MA', Maroc: 'MA', 'المغرب': 'MA', UK: 'GB', 'united kingdom': 'GB', USA: 'US',
            'The Netherlands': 'NL', 'Bosnia & Herzegovina': 'BA', Turkey: 'TR', 'Türkiye': 'TR', Etats: '', 'etats-unis': 'US', Allemagne: 'DE', Niger: 'NE', Nigeria: 'NG',
            Afghanistan: 'AF', IN: 'IN', ZZ: '', EU: '', DD: '', Morroco: '', '12': '' };
        const got = await page.evaluate((texts) => texts.map((t) => {
            const f = document.getElementById('pyt-region'), h = document.getElementById('pyt-region-hint');
            f.value = t; f.dispatchEvent(new Event('input', { bubbles: true }));
            const m = /\(([A-Z]{2})\): /.exec(h.textContent);
            return h.classList.contains('bad') ? '' : m ? m[1] : '?' + h.textContent;
        }), Object.keys(cases));
        const bad = Object.keys(cases).filter((k, i) => got[i] !== cases[k]).map((k) => k + '=' + got[Object.keys(cases).indexOf(k)]);
        const list = await page.evaluate(() => { const o = Array.from(document.querySelectorAll('#pyt-country-list option')).map((x) => x.value); return { n: o.length, uniq: new Set(o).size, ma: o.includes('Morocco (MA)'), linked: document.getElementById('pyt-region').list !== null }; });
        return { pass: !bad.length && list.n > 200 && list.n === list.uniq && list.ma && list.linked, detail: (bad.length ? 'wrong: ' + bad.join(', ') : 'all ' + got.length + ' spellings right') + ' ' + JSON.stringify(list) };
    });

    // 43. Typed for real on a results page: the override switches itself on, Save stores the code and
    //     redoes that search with it. Reopened, the field shows the country. Off again: gl= goes.
    await test('region-applied-on-save', 'feature', async ({ page, serve }) => {
        serve('https://www.google.com/', { body: doc(REGION_STUB) });
        await page.goto('https://www.google.com/search?q=cats&udm=14');
        await openPanel(page);
        await page.click('#pyt-region');
        await page.keyboard.type('morocco');
        const typed = await page.evaluate(() => ({ on: document.getElementById('pyt-region-on').checked, hint: document.getElementById('pyt-region-hint').textContent }));
        await page.click('#pyt-settings-close');
        await sleep(500);
        const url1 = page.url(), s1 = await savedSettings(page);
        await openPanel(page);
        const field = await page.inputValue('#pyt-region');
        await page.evaluate(() => document.getElementById('pyt-region-on').click());
        await page.click('#pyt-settings-close');
        await sleep(500);
        const url2 = page.url(), s2 = await savedSettings(page);
        const ok = typed.on && /gl=MA/.test(typed.hint) && url1 === 'https://www.google.com/search?q=cats&udm=14&gl=MA' && s1.region === 'MA' && s1.regionEnabled === true
            && field === 'Morocco (MA)' && url2 === 'https://www.google.com/search?q=cats&udm=14' && s2.region === 'MA' && s2.regionEnabled === false;
        return { pass: ok, detail: JSON.stringify(typed) + ' -> ' + url1 + ' field=' + field + ' off -> ' + url2 };
    });

    // 44. Every search in a tab gets the country (until 4.3.0 only the first did), and a site that keeps
    //     dropping gl= is not reloaded forever.
    await test('region-every-search', 'bug', async ({ page, serve, requests }) => {
        const settings = { regionEnabled: true, region: 'MA', endlessGoogle: false };
        serve('https://www.google.com/', { body: doc(REGION_STUB, { settings }) });
        serve((u) => u.startsWith('https://www.google.fr/') && /gl=MA/.test(u), { body: '<script>location.replace("/search?q=x&n=" + Math.random())</script>' });
        serve('https://www.google.fr/', { body: doc(REGION_STUB, { settings }) });
        const urls = [];
        for (const q of ['one', 'two', 'three&sa=X&ved=1']) { await page.goto('https://www.google.com/search?q=' + q); await sleep(400); urls.push(new URL(page.url()).search); }
        await page.goto('https://www.google.fr/search?q=x');
        await sleep(2000);
        const loops = requests.filter((u) => u.startsWith('https://www.google.fr/') && /gl=MA/.test(u)).length;
        const ok = JSON.stringify(urls) === JSON.stringify(['?q=one&gl=MA', '?q=two&gl=MA', '?q=three&gl=MA']) && loops <= 3;
        return { pass: ok, detail: urls.join(' , ') + ' | reloads when gl is dropped: ' + loops };
    });

    // 45. A name nobody knows: the panel says so and stays open, the country saved before stays, the
    //     other settings are saved. Clearing the field switches the override off and closes.
    await test('region-unknown-name', 'feature', async ({ page, serve }) => {
        serve('https://www.google.com/', { body: doc(REGION_STUB) });
        await page.goto('https://www.google.com/');
        await page.evaluate(() => localStorage.setItem('__pyt_suite_settings__', JSON.stringify({ settingsVersion: 3, region: 'FR', regionEnabled: true })));
        await page.reload();
        await openPanel(page);
        await page.fill('#pyt-region', 'Morroco');
        await page.evaluate(() => { document.getElementById('pyt-endless').checked = false; });
        await page.click('#pyt-settings-close');
        const a = await page.evaluate(() => ({ open: !!document.querySelector('#pyt-settings-overlay.active'), hint: document.getElementById('pyt-region-hint').textContent, focus: document.activeElement.id }));
        const s1 = await savedSettings(page);
        await page.fill('#pyt-region', '');
        await page.click('#pyt-settings-close');
        const closed = await page.evaluate(() => !document.querySelector('#pyt-settings-overlay.active'));
        const s2 = await savedSettings(page);
        const ok = a.open && /Morroco/.test(a.hint) && a.focus === 'pyt-region' && s1.region === 'FR' && s1.endlessGoogle === false && closed && s2.region === '' && s2.regionEnabled === false;
        return { pass: ok, detail: JSON.stringify(a) + ' kept=' + s1.region + ' cleared=' + JSON.stringify(s2.region) + ' closed=' + closed };
    });

    // 46. YouTube: the search-only home goes straight to results for that country (one load, not two).
    //     Saving a new country redoes a search, but never restarts the video you are watching.
    await test('region-youtube', 'feature', async ({ page, serve, requests }) => {
        serve('https://www.youtube.com/', { body: doc('<ytd-app></ytd-app>') });
        await page.goto('https://www.youtube.com/robots');
        await page.evaluate(() => localStorage.setItem('__pyt_suite_settings__', JSON.stringify({ settingsVersion: 3, region: 'MA', regionEnabled: true })));
        await page.goto('https://www.youtube.com/?gl=MA');
        await page.fill('.pyt-home-search-input', 'cats');
        await page.click('.pyt-home-search-btn');
        await sleep(500);
        const results = requests.filter((u) => u.includes('/results'));
        const change = async (name) => { await openPanel(page); await page.fill('#pyt-region', name); await page.click('#pyt-settings-close'); await sleep(500); return page.url(); };
        const search = await change('France');
        await page.goto('https://www.youtube.com/watch?v=abcdefghijk&gl=FR');
        const before = requests.length;
        const watch = await change('Germany');
        const saved = (await savedSettings(page)).region;
        const Y = 'https://www.youtube.com';
        const ok = results.length === 1 && results[0] === Y + '/results?search_query=cats&gl=MA' && search === Y + '/results?search_query=cats&gl=FR'
            && watch === Y + '/watch?v=abcdefghijk&gl=FR' && !requests.slice(before).some((u) => u.includes('/watch')) && saved === 'DE';
        return { pass: ok, detail: results.join(' , ') + ' | ' + search + ' | ' + watch + ' saved=' + saved };
    });

    // 47. Pasted through a chat or Markdown page, bare web addresses in the file become Markdown links
    //     (that is how 3.7.0 broke, and how 4.3.0 came back). The script must still work after that.
    await test('survives-linkified-paste', 'bug', async ({ page, serve }) => {
        const mangled = SRC.replace(/(^|[\s'"])(www\.[a-z-]+\.[a-z.]+[a-z])/gm, (_, p, h) => p + '[' + h + '](https://' + h + ')');
        const us = '<script>' + mangled.replace(/<\/script/gi, '<\\/script') + '</script>';
        serve('https://www.youtube.com/', { body: doc('<a id="l" href="https://www.youtube.com/redirect?q=https%3A%2F%2Fexample.net%2F">r</a>', { inject: false, head: us }) });
        serve('https://www.google.co.uk/', { body: doc('<a id="l" href="https://www.google.com/url?q=https://example.com/page&sa=U">r</a>', { inject: false, head: us }) });
        await page.goto('https://www.youtube.com/');
        await sleep(300);
        const home = await page.evaluate(() => !!document.getElementById('pyt-home-search'));
        await page.dispatchEvent('#l', 'mousedown');
        const yt = await page.getAttribute('#l', 'href');
        await page.goto('https://www.google.co.uk/search?q=t');
        await page.dispatchEvent('#l', 'mousedown');
        const g = await page.getAttribute('#l', 'href');
        const n = mangled.split('](https://').length - SRC.split('](https://').length;
        return { pass: n > 0 && home && yt === 'https://example.net/' && g === 'https://example.com/page', detail: n + ' links injected, search home=' + home + ' yt=' + yt + ' google=' + g };
    });

    // 48. "Save & Close" is also at the top, on the title line and to its right, inside the panel and in
    //     view as the panel opens (the other one is a long scroll down). It saves and closes too.
    await test('panel-save-button-on-top', 'feature', async ({ page, serve }) => {
        serve('https://www.google.com/', { body: doc(REGION_STUB) });
        await page.goto('https://www.google.com/');
        await openPanel(page);
        const box = await page.evaluate(() => {
            const r = (s) => document.querySelector(s).getBoundingClientRect();
            const p = r('#pyt-settings-panel'), h = r('#pyt-settings-panel h2'), b = r('#pyt-settings-close-top');
            return { sameLine: Math.abs((h.top + h.bottom) / 2 - (b.top + b.bottom) / 2) < 2, right: b.left >= h.right, inside: b.right <= p.right && b.top >= p.top, titleLines: Math.round(h.height / 21) };
        });
        await page.evaluate(() => { document.getElementById('pyt-endless').checked = false; });
        await page.click('#pyt-settings-close-top');
        const closed = await page.evaluate(() => !document.querySelector('#pyt-settings-overlay.active'));
        const saved = (await savedSettings(page)).endlessGoogle;
        return { pass: box.sameLine && box.right && box.inside && box.titleLines === 1 && closed && saved === false, detail: JSON.stringify(box) + ' closed=' + closed + ' endlessGoogle saved=' + saved };
    });

    // 49. YouTube's AI parts go, their look-alikes stay: chapters sit in the same box as summaries, and other
    //     buttons, chips and panels use the same elements. Attribute names as seen on live YouTube (2026-12-26).
    await test('hide-ai-features', 'feature', async ({ page, serve }) => {
        const ICON = '<svg><path d="M480-80q0-83-31.5-156T363-363Z"></path></svg>';
        const meta = (id, attr) => '<div id="expandable-metadata" data-k="' + id + '"><ytd-expandable-metadata-renderer ' + attr + '><div id="header">x</div></ytd-expandable-metadata-renderer></div>';
        const el = (k, tag, attr, inner) => '<' + tag + ' data-k="' + k + '" ' + (attr || '') + '>' + (inner || 'x') + '</' + tag + '>';
        const ai = meta('ai-summary', 'has-video-summary=""')
            + '<ytd-structured-description-content-renderer><div id="video-summary" data-k="ai-desc-summary">x</div>' + el('ai-desc-ask', 'yt-video-description-youchat-section-view-model') + el('ok-desc', 'div') + '</ytd-structured-description-content-renderer>'
            + el('ai-ask', 'yt-button-view-model', '', '<button-view-model class="you-chat-entrypoint-button">Ask</button-view-model>')
            + el('ai-ask-icon', 'yt-button-view-model', '', '<button>' + ICON + 'Ask</button>')
            + el('ai-panel', 'ytd-engagement-panel-section-list-renderer', 'target-id="PAyouchat"')
            + '<yt-searchbox data-k="ok-searchbox">s' + el('ai-search', 'button', 'client-ve-type="307188"') + el('ok-search', 'button', 'client-ve-type="10349"') + '</yt-searchbox>'
            + el('ai-chip', 'yt-chip-cloud-chip-renderer', 'chip-style="STYLE_AI_MODE_CHIP"');
        const ok = meta('ok-chapters', '') + el('ok-share', 'yt-button-view-model', '', '<button-view-model class="x">Share</button-view-model>')
            + el('ok-panel', 'ytd-engagement-panel-section-list-renderer', 'target-id="engagement-panel-searchable-transcript"')
            + el('ok-chip', 'yt-chip-cloud-chip-renderer', 'chip-style="STYLE_HOME_FILTER"') + '<div id="header" data-k="ok-header">' + ICON + 'x</div>';
        serve('https://www.youtube.com/', { body: doc(ai + ok) });
        await page.goto('https://www.youtube.com/results?search_query=cats');
        await sleep(300);
        const seen = () => page.evaluate(() => [...document.querySelectorAll('[data-k]')].filter((e) => e.getClientRects().length).map((e) => e.dataset.k));
        const total = await page.evaluate(() => document.querySelectorAll('[data-k]').length);
        const lookAlikes = await page.evaluate(() => document.querySelectorAll('[data-k^="ok-"]').length);
        const on = await seen();
        await openPanel(page);
        await page.evaluate(() => { const t = document.getElementById('pyt-hide-ai'); if (t) t.checked = false; });
        await page.click('#pyt-settings-close');
        await sleep(200);
        const off = await seen();
        const okAll = on.filter((k) => k.startsWith('ok-')).length;
        const pass = !on.some((k) => k.startsWith('ai-')) && okAll === lookAlikes && off.length === total && (await savedSettings(page)).hideAI === false;
        return { pass, detail: 'on: visible=' + on.join(',') + ' | off: ' + off.length + '/' + total + ' visible' };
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
