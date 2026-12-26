# Google Privacy & YouTube Enhancement Suite — AI Context File
_Last synced: 2026-12-26 (v4.5.0)_

## 1. What This Is (Plain English)

- **In one sentence:** One browser userscript.
  - On Google it removes click tracking (including the encrypted `/goto` links), cleans URLs, loads result pages one after another as you scroll and hides the sites you block.
  - On YouTube it skips ads, removes Shorts, replaces the home feed with a search box, skips sponsor segments, stops videos from playing on their own and strips tracking (`&pp=`, `&si=`, `&feature=`) from video links. The whole YouTube side can be switched off ("Enable on YouTube").
- **Why it exists:** Google and YouTube are built to keep you clicking. This makes them usable for research and lectures. It started as a merge of several separate userscripts that fought each other when installed side by side.
- **Who uses it:** Mostly the author, plus Greasy Fork installs (script 568928). Greasy Fork syncs from this repo, so a merge to `main` is a release (4.4.1 arrived within minutes, checked 2026-12-26).
- **Vibe:** Polished personal tool. Heavily commented, written defensively, no dependencies on purpose. One big file, because userscripts ship as one file anyway.

### Two version lines (read this first)
- **The 3.x → 4.1.0 → 4.2.0 → 4.3.0 → 4.4.x → 4.5.0 line** is what the author actually runs. The file in this folder is 4.5.0. 4.1.0 was built on the author's installed 3.7.0, 4.2.0 answers the author's feedback on 4.1.0, 4.3.0 adds the YouTube link cleaner and 4.4.0 the region override by country name, both asked for by the author.
- **The repo's 4.0.0** (commit `7da8de7`, PR #19) was a separate rewrite that the author never adopted. It added:
  - study notes, resume playback, per-channel speed, an A-B loop and a session timer;
  - a diagnostics panel and the `registerLayer` system;
  - ad-payload stripping via `JSON.parse`/`fetch` hooks.
- 4.1.0 and later contain 4.0.0's **bug fixes**, not its features. To bring a feature over, port it from `git show 7da8de7:"Google Privacy & YouTube Enhancement Suite.js"` one at a time. Its own CONTEXT notes (`git show bc55f0f:google-privacy-youtube-suite/CONTEXT.md`) describe that architecture.

## 2. How To Run It

There is **no build, no install and no package manager**. It is one `.js` file.

- **Setup once:** Install Tampermonkey or Violentmonkey in the browser.
- **Run dev:** Paste the file into the userscript manager's editor, save, and reload google.com or youtube.com. Press `Alt+S` for the settings panel.
- **Build / deploy:** Greasy Fork (script 568928) syncs this file from GitHub. The author set that up on 2026-12-26. Users update from Greasy Fork (`@downloadURL` / `@updateURL` point there). So **treat a merge to `main` as a release**:
  - Test on real Google and YouTube *before* merging: paste the branch's file into the userscript manager. There is no manual step left after the merge to catch a mistake.
  - Bump `@version`. Userscript managers only update when it goes up.
  - Don't rename or move the file. The sync reads it at its path, so releases would stop. If it must move, change the sync address on Greasy Fork too.
  - To check a release, compare the version here with `main`:

    ```bash
    curl -sSL "https://update.greasyfork.org/scripts/568928/Google%20Privacy%20%20YouTube%20Enhancement%20Suite.meta.js" | grep @version
    ```

    Greasy Fork rewrites the spacing of the `@downloadURL` / `@updateURL` lines. The rest of the file should be identical.
- **Required env vars:** none. No secrets, no API keys.

### How to test a change
`tests/harness.js` is a headless-Chromium harness with 48 behavioural checks. Each check reproduces a bug (checks 1–29: of 3.7.0; checks 30–38: of 4.1.0) or protects a feature (checks 39–41: the 4.3.0 link cleaner; checks 42–47: the 4.4.0 region override and link-proof hostnames; check 48: the top Save button). Run it from this folder:

```bash
node tests/harness.js "Google Privacy & YouTube Enhancement Suite.js"
```

- It needs Playwright with Chromium (`npm i playwright && npx playwright install chromium`).
- Add a second argument (a regex) to run only the checks whose names match.
- Expected: **49/49** on 4.5.0. For comparison: 4.4.1 gives 48/49 (it fails `hide-ai-features`), 4.3.0 gives 41/47 on checks 1–47 (it fails the 6 region and hostname checks), 4.2.0 gives 38/41 on checks 1–41 (it fails the 3 link-cleaner checks), 4.1.0 gives 30/38 on checks 1–38 (it fails 8 of the 9 checks added in 4.2.0: they are the bugs the author reported) and the author's 3.7.0 gives 2/38 (1/29 on the original checks).
- The checks are independent, so several processes can each run a part of them (the second argument) at the same time.
- `youtube-clean-links` runs only the 3 link-cleaner checks. Check 40 imitates a script that saved `pushState` before the suite wrapped it by calling an `<iframe>`'s native `History.prototype.pushState` on the page's `history`.

How the harness works:

- Every request is answered with `route.fulfill`, so it makes no real Google or YouTube traffic.
- Stub pages are served **at the real hostnames**. The script gates almost everything on `location.hostname`, so a `localhost` page would test nothing.
- The script is inlined at the top of `<head>`.
- Check 1 uses `addInitScript`, which runs before `<html>` exists. That is the harshest case: Violentmonkey and Tampermonkey's "instant" injection.
- A failing check prints what it saw.
- Any `pageerror`, or any `[PrivacySuite] … error` console line, also fails the check.
- Stored settings in a stub default to `settingsVersion: 3`, so the one-time migration (§5) does not fire. Pass `settingsVersion: 2` to test it, as `settings-migration-v3` does.
- `serve(matcher, response)`: the first matcher registered wins. Register the specific ones (a function, e.g. `start=20`) before a hostname prefix.

## 3. Tech Stack

- **Language + runtime:** Plain browser JavaScript (ES2022: it uses class static fields). No transpiler, no TypeScript. Nothing here is a Node project.
- **Framework / key libraries:** None. Zero dependencies is deliberate (`@grant none`, no `@require`).
- **What kind of project:** A userscript (Tampermonkey / Violentmonkey / Greasemonkey). One file, about 2,980 lines.
- **External services:** only `sponsor.ajay.app` (SponsorBlock, on by default in this line). It is a hash-prefix lookup, so only 4 hex characters of `SHA-256(videoId)` leave the browser. The age-bypass module and its proxy hosts were removed in 3.7.0.
- **Key metadata** (lines 1–215):
  - `@version 4.5.0`, `@license MIT`;
  - `@run-at document-start`, `@grant none`;
  - **no `@noframes`** (see §5, frame guard);
  - 199 `@match` lines: every Google ccTLD plus youtube.com, youtube-nocookie.com and music.youtube.com.

## 4. Code Map

- `Google Privacy & YouTube Enhancement Suite.js` — **the entire project.** The header comment (from line 217) has the module list and the full changelog. Read it before the code.
- `README.md` — the user-facing feature guide, defaults and shortcuts. Greasy Fork syncs it as the script's page text (additional info), so write links as full `https://` addresses. Greasy Fork turns a relative file link into its raw address, which opens as plain text, and leaves `#section` links as they are (seen 2026-12-26). The *Credit* section links every project the suite builds on: add new sources there.
- `tests/harness.js` — the test harness (§2).
- `../index.html` — the repo's "Userscript Hub" page. Its entry for this suite (Greasy Fork 568928) keeps the old id `dont-track-google`, because saved selections refer to it.

### Landmarks inside the file

| Line | What lives there |
|---|---|
| 1–215 | `==UserScript==` metadata. Do not "tidy" the `@match` lines |
| 217–361 | Module list + changelog (4.5.0, 4.4.1, 4.4.0, 4.3.0, 4.2.0, 4.1.0, then 3.x) |
| 372 | `ENV`: hostname gates (`isGoogleSearch`, `isYouTube`, `isYouTubeDesktop`, `isYouTubeMusic`, `isGoogleNews`…) |
| 383–399 | `SUITE_VERSION`, `IN_FRAME`, `IS_YT_EMBED`, **frame guard**, `_isGoogleSearchPath()` |
| 404–456 | `SETTINGS_KEY`, `DEFAULT_SETTINGS`, `_loadSettings()` with the **one-time migrations** (`settingsVersion`) |
| 463 | **`YT_ON`**: the "Enable on YouTube" master switch, read once at load |
| 469–499 | `_safeRun`, `_whenRoot`, `_appendToHead`, `_setRootClass`, `_visible`, `_keyIs` |
| 505 | `BLOCK_PRESETS`, `normalizeBlockedDomain`, `buildBlocklist` (shared by the panel and Module 12) |
| 534 | Countries: `YT_COUNTRIES` (YouTube's list), `countryIndex()`, `resolveCountry()` (name or code → code), `countryLabel()` |
| 601 | `getRealLinkFromGoogleUrl()`: the shared link decoder, including `/goto` resolution. **Stringified into the page**, see §6 |
| 689 | Shared `MutationObserver` + `registerMutationCallback` |
| 806 | Papyrus font (`PAPYRUS_HERE`, icon-font exclusions) |
| 835 / 1024 | `createSettingsPanel()` / `saveAndCloseSettings()` |
| 1103 / 1145 | Gear button (`GEAR_HERE`, Google Search only) / global shortcuts (`Alt+S`, `Alt+P`) |
| 1172 / 1214 / 1240 | Module 7 region (`activeRegion`, `regionUrl`, `applyRegionNow`) · Module 11 URL cleaner · Module 13 redirect skipper |
| 1263 | Module 12: search blocklist (`realHref()` → shared decoder → visible domain) |
| 1391 | Module 1: anti-tracking, a *Don't Track Me Google* port (`setupAggresiveUglyLinkPreventer` at 1533) |
| 1638 | Module 6: endless scroll (Pagetual-style paging, see §6) |
| 1869 | **Start of the YouTube closure** (`if (YT_ON)` → `_safeRun('YouTube:SharedInit')`). Everything YouTube-side lives in it, except Modules 2, 14 and 15 |
| 1875 | `ytCSS`: ad, focus and scroll CSS; toggle styles (`hideAIStyleEl`, `hideCommentsStyleEl` at 1942) and grid CSS follow |
| 1980 | Module 3: `shortsUrlToWatch()` + click interception |
| 2058 | Search-only home (`SEARCH_HOME_HERE`) |
| 2082–2216 | Module 4: ads (`_getPlayerEl`, `_adPlaying`, `skipVideoAd`, `watchAdClass`) and nag removal (`removeNagDialogs`) |
| 2220–2281 | "Still watching?": activity pulse, `_lastUserInput`, `_swState`, `handleStillWatching()` |
| 2286 | `initUnifiedYTObserver()`: dialog-only detection + search-home keep-alive |
| 2356 | Autoplay-next off; play listener (hover previews, trailers, Join video) |
| 2386 | Module 8: default speed / theater / fullscreen (skipped on YouTube Music) |
| 2555 | `startAllYTSystems()`: the YouTube entry point |
| 2595 | Module 2: old-style UI (`class YTP`, experiment flags). **Opt-in** (`oldYouTubeUI`) |
| 2725 | Module 14: SponsorBlock |
| 2862 | Module 15: YouTube link cleaner (`stripYTTracking()`, the `History.prototype` wrap, `linkObserver`), see §6 |

### Storage
One `localStorage` key: `__pyt_suite_settings__`. It is per origin, so google.com, google.co.uk and youtube.com each keep their own copy.

## 5. Rules For Editing This Code

- **Keep `@grant none`, zero dependencies.** `@grant none` runs the script in page context. That is the only way Module 1's hooks and the `/goto` resolver can see the page's own objects (`window.W_jd`, the `HTMLAnchorElement.prototype.href` setter).
- **Never put the file through a Markdown renderer or a chat that turns URLs into links.** That is how 3.7.0 got `'[www.youtube.com](https://…)'` inside string literals. Check before you ship:

  ```bash
  grep -c "](http" "Google Privacy & YouTube Enhancement Suite.js"
  ```

  It must print 0.
- **Test hostnames with a regex, never a `'www.…'` string.** The author's 4.3.0 came back from a chat with the same corruption. `/^www\.youtube\.com$/` survives it, `'www.youtube.com'` does not. Check 47 linkifies the source and runs it.
- **No `innerHTML` and no `DOMParser` string sinks.**
  - Gmail and Docs enforce Trusted Types, so any `innerHTML` string throws.
  - Build DOM with `_el()`, `createElement` or `createElementNS` (the gear SVG uses `createElementNS`).
  - To fetch a page, use XHR with `responseType = 'document'`.
- **Assume nothing exists at document-start**, not even `document.documentElement`. Go through `_appendToHead()`, `_setRootClass()` or `_whenRoot()`. Observe `document`, not `document.body`.
- **Declare before you call.** `_safeRun` catches errors. So reading a `let` or `const` above its declaration (a TDZ error) kills the whole module silently.
- **Frame guard instead of `@noframes`.** The script runs in the top window, plus YouTube `/embed/` players (ad skipping and SponsorBlock). Anything that only makes sense in the top window must check `!IN_FRAME`: UI, shortcuts, the region reload, the redirects.
- **New settings need three edits:**
  - the `DEFAULT_SETTINGS` key;
  - a control in `createSettingsPanel()`;
  - a read in `saveAndCloseSettings()`.

  If the setting should apply without a reload, re-apply it in the `pyt-settings-changed` listener inside the YouTube closure. Top-level code cannot call into that closure. If it can only apply on reload (it acts at document-start, like `youtubeEnabled` and `oldYouTubeUI`), say "(reload to apply)" in its panel text.
- **Changing a default needs a migration.** "Save" writes every key, so a saved config holds the old default as if the user had chosen it. Add a one-time step in `_loadSettings()` keyed on `settingsVersion`, and bump it in `DEFAULT_SETTINGS`. Version 2 forced the search home on; version 3 (4.2.0) reset Papyrus and focus mode to off.
- **New YouTube code checks `YT_ON`, not `ENV.isYouTube`.** Otherwise it ignores the "Enable on YouTube" switch. The only YouTube-side code that runs with the switch off is the settings panel and `Alt+S`.
- **Shortcuts use `_keyIs(e, ch)`**, which falls back to `e.code`. Never compare `e.key` alone: macOS Option and AZERTY change the character.
- **Bump `@version`, `SUITE_VERSION` and the changelog together.** The panel title reads `SUITE_VERSION`.
- **Comment the *why*.** The file's "this looks wrong, here is the browser quirk" comments are the point. Match them.
- **Port fixes both ways with `../google-custom.js`.** It shares most of this code.

## 6. Fragile Bits & Landmines

### The `/goto` resolver depends on Google internals
Google search results now link to `/goto?url=CAES…`, and the target is encrypted. `resolveGoto()` (inside `getRealLinkFromGoogleUrl`) finds the result record in `window.W_jd`:

- **Matching:** the record matches when `record[17] === <the /goto URL>`.
- **Real URL:** it is at `[32][3][0]` (web), `[32][2][5][1]` (image) or `[32][11][7]` (video).
- **Hidden records:** some records sit inside objects stored under Symbol keys.
- **Fallback:** an ancestor's `data-lpage`.
- **Source:** this is the technique of *Don't Track Me Google* 4.30.

When Google changes the layout, links stay encrypted and Module 12 falls back to the visible domain (`<cite>`). Re-check DTMG's `main_world.js` for the current indexes.

The function is **stringified and run in the page** (`')(' + getRealLinkFromGoogleUrl + ')'`), so it must stay self-contained. It may use only browser globals, never another helper from this file. ESLint `no-undef` on the extracted function is a quick check.

### YouTube dialogs: narrow on purpose
- **Nag removal** (`removeNagDialogs`) removes only a `tp-yt-paper-dialog` containing an enforcement message or a `/premium` link, plus `tp-yt-iron-overlay-backdrop`. Backdrops are removed only within 2 s of removing a nag.
  - Never remove `ytd-popup-container`. It hosts every menu and dialog, and none open again until a reload.
  - Never remove backdrops in general. Share and Report use them.
- **"Still watching?"** (`handleStillWatching`) clicks *confirm* only if all of these hold:
  - the dialog opened while you were idle, for 5 s or more;
  - it was judged once, at first sight, or at YouTube's `yt-popup-opened` event;
  - it has no visible Cancel button;
  - the URL is `/watch`;
  - the video is paused.

  Each condition stops a real confirm dialog (Unsubscribe, Delete playlist) from being answered. Do not relax them. Do not hide `yt-confirm-dialog-renderer` with CSS either, because 3.x did exactly that.

### Ads
- **Ad detection:** "an ad is on screen" means the player has the `ad-showing` or `ad-interrupting` class (`_adPlaying(player)`). Overlay nodes (survey, "ad ends in" countdown) can linger after an ad. Treating them as an ad made 3.x fast-forward real videos.
- **After an ad:** the speed is restored from `player.getPlaybackRate()`. YouTube resets the element's rate to 1 during ads, so a rate read during the ad is useless. Mute goes through `player.mute()` and `player.unMute()` first. Volume 0 is undone.

### Hide AI features (4.5.0)
- **Go by YouTube's own names, not by the sparkle icon.** The idea is youtube-classic's, but its rules look for the icon's path, `M480-80q0-83…`. YouTube has redrawn the icon (`M12 2c.39 0 .71…` on live search results, 2026-12-26), so those rules left every summary visible. The attribute `has-video-summary` was there each time.
- `#expandable-metadata` also holds **chapters**. Only `[has-video-summary]` marks a summary.
- **Never hide by `div#header`**, as youtube-classic does. The live search page, its section lists and the side menu use that id too.
- **Seen live:** the summary in search results. **Not seen live:** the *Ask* button, section and panel, and *Ask YouTube* in search. YouTube did not show them to the signed-out test browser. Their names (`you-chat-entrypoint-button`, `PAyouchat`, `STYLE_AI_MODE_CHIP`, ve-type `307188`) come from the code YouTube served that day. If one shows up again, look for a renamed one first.
- The home page's AI and Playables shelves need no rule: `buildGridCSS()` already hides every `ytd-rich-section-renderer` there.
- *Control Panel for YouTube* knows these parts well, but it is **All Rights Reserved**: do not copy its code.

### Old-style UI (Module 2)
- **Opt-in since 4.2.0** (`oldYouTubeUI`, default off). Until 4.1.0 fixed a corrupted hostname literal it never ran at all. Once it ran, its experiment flags could leave the comments or the recommendations column empty on current YouTube, which the author reported. Keep it opt-in unless it is re-checked against live YouTube.
- It only changes runtime flags (no cookie, no storage), so switching it off and reloading restores YouTube's own layout.
- The long `EXPFLAGS` list reverts the layout. Entries that look unused still matter.
- Player flags can only be decoded once `yt.config_.WEB_PLAYER_CONTEXT_CONFIGS` exists, so `bruteforce()` applies them on first sight.
- The MutationObserver merges once per batch. Per added node it was thousands of deep merges.

### Also be careful with
- **Papyrus** (`PAPYRUS_HERE`): Google Search/News and YouTube only. Every selector carries `:not([class*="material-icons"])…`, because icon fonts draw icons from ligature words.
- **Endless scroll** (Module 6) pages the way *Pagetual* (hoothin) does. The page just loaded says where the next one is.
  - **Read Google's *Next* link (`#pnnext`) before touching the fetched document.** It sits in the bottom block (`#botstuff`, or `#foot` in older markup), which is filtered out, and `adoptNode` then moves the content out of that document. 4.1.0 looked afterwards, found nothing and stopped after one page.
  - **Modes:** if the page has a pager, follow `#pnnext` (no link means the last page). Without any pager markup, count `start=(n-1)*perPage` and stop on an empty page or a page whose result links were all seen before.
  - **Thumbnails:** scripts never run in a fetched document. `fillImages()` copies the values of Google's inline `_setImagesSrc(ii, s)` calls (data: images) and of `google.ldi` (image URLs, only on Google image hosts), before adoption, because image ids repeat page 1's. Pagetual loads Google in a hidden iframe instead, so its scripts run; that costs a full page load per page.
  - Pages go before page 1's `#botstuff`, so related searches stay at the very bottom. The pager there is swapped for the newest page's (Pagetual's `replaceElement`). Each page drops `#taw`/`#tads` (ads, "Did you mean").
  - Limits: up to `MAX_CHAINED` (3) pages in a row without a scroll; after a failed load, a pause of 2 s then 4 s, and a stop at the 3rd failure. A `/sorry/` response (CAPTCHA) stops at once.
  - An allow-list of verticals (`UDM_OK`, `TBM_OK`): a new Google vertical stays untouched until someone checks it.
- **Grid CSS:** the media queries may only lower the column count (`Math.min`).
- **The 199 `@match` lines** look like bloat. They are every Google ccTLD.

### YouTube link cleaner (Module 15)
- **What it removes:** `pp`, `si` and `feature`, nothing else. `pp` is a base64 protobuf. On links from a search it holds the query as field 89: `pp=ygUBdA%3D%3D` = bytes `ca 05 01 74` = field 89, `"t"`. Keep `t`, `list`, `index` and `lc` (they change what plays), and `ab_channel` (ad blockers allow-list channels by it).
- **Two paths, both needed.** A left click goes through YouTube's router, which `pushState()`s a URL from its own data and never reads the `href`. Hover, *Copy link address*, middle-click and drag read the `href`.
  - **Address bar:** `pushState`/`replaceState` are wrapped on `History.prototype` (so calls through the prototype are caught too). Only the URL argument changes; the state object passes through untouched, because YouTube reads it back on Back/Forward. `cleanAddressBar()` repeats the job at `yt-navigate-finish`, `popstate` (deferred, after YouTube's own handler), `DOMContentLoaded` and on Save. That covers a `pushState` another script saved before the wrap. Never call `replaceState(null, …)` on YouTube: it throws that state away.
  - **Links:** a dedicated `MutationObserver` on `document` (child lists + `href` attributes), because YouTube fills new items before inserting them and recycles old ones by rewriting their `href`. The shared observer batches per frame and does not watch attributes, so it would not do. A capture listener (`mouseover`, `focusin`, `mousedown`, `touchstart`, `contextmenu`, `auxclick`) cleans the link under `composedPath()` at the moment of use, which also covers shadow roots.
- **Rewrite the string, never re-serialise the URL.** A relative `href` must stay relative: the Shorts CSS matches `a[href^="/shorts"]`, and `new URL(…).href` would make it absolute. `URLSearchParams.toString()` would also re-encode the other parameters.
- **Scope:** only YouTube hosts (another site's `si` or `feature` is its own business), and only content paths (`YT_CONTENT_PATH`: `/watch`, `/playlist`, `/shorts/`, `/live/`, `/clip/`, channels; any path on `youtu.be`). `/signin`, `/redirect` and other pages keep everything. Top window only (`!IN_FRAME`), and behind `YT_ON`.

### Region override (Module 7)
- **The setting stores the code**, never the name. `resolveCountry()` matches whole names only: with prefix matching, "Niger" could become Nigeria.
- **Two sources of names:** `YT_COUNTRIES` (109 countries, from searchapi.io's list for YouTube's `gl`) comes first, then `Intl.DisplayNames` in English and the browser's languages. `Intl.DisplayNames` also names retired codes (`DD` = Germany) and non-countries (`EU`, `ZZ`), so both are filtered out.
- **Loop guard:** `sessionStorage.__pyt_region_reloads` holds the addresses reloaded in the last 10 s: never the same one twice, never more than 3. Do not key it on the path again: `/search` is the same for every search, so until 4.3.0 only the first search in a tab got its country.
- **Save never reloads `/watch`**: the video would start over. Switching the override off on YouTube also waits for a page load when the address no longer holds `gl=`.

### Known limits (not bugs)
- **Settings do not sync across origins.** Fixing that would need `GM_setValue`, so `@grant`, so leaving page context.
- **Skip Redirect Pages** also skips Google's "you are leaving Google" safety check. The settings text says so.
- **`Alt+F` (focus mode)** takes Chrome's menu shortcut on YouTube. `Alt+E` still opens the menu.
- **Embedded players on other sites use default settings.** Browsers partition storage per top-level site, so a youtube.com player inside another site cannot read youtube.com's settings. With "Enable on YouTube" off, such players still get ad handling and SponsorBlock.
- **The harness uses stub pages.** Live checks from a cloud container (2026-12-26, signed out):
  - **Worked on live YouTube:** home and search pages load with no script errors. The search-only home, Shorts hiding, the region (`GL` became `MA`), the link cleaner (56 `pp=` links → 0) and the AI summary switch all do their job.
  - **Blocked by a robot check:** Google Search, and video pages after the first load. Do not work around it; check those in a normal browser. So Google's real markup (pager, `_setImagesSrc`, `google.ldi`), ads, SponsorBlock and the experiment flags are still unchecked live.
- **The link cleaner does not touch the Share dialog.** Its `youtu.be/ID?si=…` text box is YouTube's own field, not a link.

## 7. Current State

- **Newest:** v4.5.0 (branch `claude/wizardly-pascal-1e7tfc`): *Hide AI Features*, on by default, learned from youtube-classic 2026.12.4.1.
- **Before that:** v4.4.1 (same branch): a second *Save & Close* button on the panel's title line.
- **Same branch:** v4.4.0. The region override takes a country name or code and reaches every search, and the hostname checks survive a paste through a chat.
- **Before that:** v4.3.0 (branch `claude/gifted-cori-361wg2`). It adds the YouTube link cleaner (Module 15, "Clean YouTube Links", on by default) the author asked for: no `&pp=` on video links or in the address bar.
- **Before that:** v4.2.0 (commit `3008c8b`) answered the author's feedback on 4.1.0:
  - endless scroll now pages on and on;
  - "Enable on YouTube" master switch;
  - the old layout is opt-in;
  - comments have their own switch, and focus mode hides only the recommendations;
  - Papyrus and focus mode are off by default, with a one-time reset of saved settings.
- **Earlier:** v4.1.0 (commit `5757ed9`) fixed 3.7.0's bugs, resolved `/goto` links and added ideas from issue #22's references. The age bypass stays removed, as issue #22 asked.
- **Next up:**
  1. Check in a normal browser what the robot check blocked here: endless scroll and `/goto` links on Google, ads and SponsorBlock on video pages, and the *Ask* button signed in.
  2. Decide which 4.0.0 features to port onto this line (§1), one at a time, each with a harness check.
  3. Undecided: dislike counts (youtube-classic uses the Return YouTube Dislike service). It would send every video ID to a third party, unlike SponsorBlock's 4-character hash, so it should be off by default.
  4. Issue #3: zoom to 25% and macOS-dock-style hover zoom on YouTube thumbnails (not started).

## 8. Update Protocol (Verbatim)

> **For the AI Assistant:** When asked to "Update CONTEXT.md":
> 1. Re-run Phase 0 — check for new `GEMINI.md` / `CLAUDE.md` / `.github/` files.
> 2. Re-scan the tree, manifests, and `.github/workflows/` for drift.
> 3. Read our recent conversation for new decisions, fragile bits discovered, or shifted goals.
> 4. Refresh the `_Last synced_` line with today's date and current commit SHA.
> 5. Rewrite — do not append. One clean source of truth. Preserve still-true content, revise the rest.
> 6. Keep §1 and §2 in plain English. Keep the file under ~350 lines.

---

### Absent by design (checked, not found)

There is no `package.json`, lockfile, `tsconfig.json`, `Dockerfile`, `.env.example`, `.nvmrc`, `.github/workflows/`, `LICENSE` file (MIT is declared in the userscript header) or `dependabot.yml`.

The only test is `tests/harness.js`, run by hand. A single-file userscript needs none of the rest. Do not add a build pipeline without a specific reason.
