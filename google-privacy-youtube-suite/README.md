# Google Privacy & YouTube Enhancement Suite

**A single userscript that makes Google and YouTube behave like tools instead of slot machines.**

On Google it removes click tracking, including the new encrypted `/goto` result links. It also cleans URLs, loads more results as you scroll and hides the sites you block. On YouTube it skips and mutes ads, removes Shorts, replaces the home feed with a search box, and skips sponsor segments. It also stops videos from playing on their own.

- **Version:** 4.1.0
- **License:** MIT
- **Greasy Fork:** https://greasyfork.org/en/scripts/568928
- **Dependencies:** none. One file, no build step, no `@require`, `@grant none`.

> **Which line is this?** 4.1.0 continues the 3.x line you have installed (3.7.0). It does **not** include the extra features of the repo's 4.0.0 (study notes, resume playback, per-channel speed, A-B loop, session timer, diagnostics panel, ad-payload stripping). Its bug fixes are included. See [What changed in 4.1.0](#what-changed-in-410).

---

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open [`Google Privacy & YouTube Enhancement Suite.js`](./Google%20Privacy%20%26%20YouTube%20Enhancement%20Suite.js), click **Raw**, and your userscript manager offers to install it.
3. Press **`Alt+S`** on Google or YouTube to open the settings. On Google Search there is also a ⚙ button in the bottom-right corner.

> The `@updateURL` points at Greasy Fork. A copy installed from this repo will later "update" itself to whatever version is published there.

---

## Features

### Google

| Feature | What it does | Default |
|---|---|---|
| **Anti-tracking** | Result links point at the real site: `/url?q=` is decoded and `ping` beacons and `data-ved` are removed (*Don't Track Me Google* port). | on |
| **Encrypted `/goto` links** | Google now hides the target behind `/goto?url=CAES…`. The real URL is read from Google's own page data (`window.W_jd`, `data-lpage`), locally. Nothing is sent anywhere. | on |
| **Strip tracking from outbound links** | Removes `utm_*`, `gclid`, `fbclid`, `srsltid`… from the link you click | on |
| **Skip redirect pages** | Jumps through `google.com/url` and `youtube.com/redirect` interstitials. This also skips Google's "you are leaving Google" check. | on |
| **Search URL cleaner** | Removes tracking parameters from the address bar. It leaves AI Mode (`udm=50`) alone, because AI Mode stores its conversation in those parameters. | on |
| **Endless scroll** | Loads the next result page as you scroll. Only on plain result lists (All, Web, News, Videos, Forums, Books). It continues from the page you are on and stops at the last page or at a CAPTCHA. At most 10 extra pages. | on |
| **Search blocklist** | Hides results from domains you list (one per line, `https://` and paths are accepted). The optional *Social media* preset adds 6 domains. Matching uses the real link first, then the visible domain. | empty |
| **Region override** | Forces a country (`gl=`) on Google and YouTube | off |
| **Papyrus font** (`Alt+P`) | Papyrus with larger text, on Google Search/News and YouTube only. Icons stay icons. | on |

### YouTube

| Feature | What it does | Default |
|---|---|---|
| **Ads** | Hides ad slots and clicks *Skip*. Unskippable ads are muted, blurred and fast-forwarded (16×). Afterwards your speed, mute state and volume come back. | on |
| **Anti-adblock / Premium nag** | Removes that one dialog and its dark backdrop, and resumes the video. Other menus and dialogs are not touched. | on |
| **"Still watching?"** | A small activity signal stops the prompt from appearing. If it appears anyway, it is answered only if it opened while you were idle, paused the video and has no *Cancel* button. Real questions (Unsubscribe, Delete…) are never answered for you. | on |
| **SponsorBlock skipper** | Skips sponsor segments (or also self-promo, intros, outros, previews, reminders). Only 4 hex characters of `SHA-256(videoId)` leave your browser. Segments submitted for a different video length are ignored. | on |
| **Anti-Shorts** | Hides Shorts shelves, tiles and guide entries. Shorts links open as normal watch pages, already at the click. | on |
| **Search-only home** | Replaces the home feed with a centred search box and links to Subscriptions, History, Watch later, Playlists and You. A video still playing in the miniplayer is paused. Not on YouTube Music. | on |
| **Autoplay next off** | Turns off *Up next* autoplay (playlists still advance). Channel trailers and the *Join* video are paused when they start by themselves. | on |
| **Block hover previews** | Thumbnails don't play on hover | on |
| **Old-style UI** | Reverts rounded corners and the post-2022 layout (www.youtube.com) | always |
| **Focus mode** (`Alt+F`) | Hides the sidebar, comments and end cards on watch pages | on |
| **Grid columns** | Videos per row on home/subscriptions (3–6). Smaller screens can lower it, never raise it. | 5 |
| **Remaining time** | Time left, adjusted for playback speed | on |
| **Default speed** (`Alt+1`–`4`) | 1× / 1.5× / 2× / 3×, applied through YouTube's own player, so its speed menu agrees | 1× |
| **Clean search results** | Hides "people also watched" shelves in YouTube search | on |
| **Auto theater / auto fullscreen** | Opens watch pages in theater mode or fullscreen | off |
| **Reduce animations** | Removes ripples and transitions | off |

Embedded YouTube players on other sites get ad handling and SponsorBlock only. YouTube Music gets no search home, default speed, theater or fullscreen.

---

## Keyboard shortcuts

| Key | Where | Action |
|---|---|---|
| `Alt+S` or `Ctrl+?` | everywhere | Open settings |
| `Esc` | settings | Close settings |
| `Alt+P` | Google Search/News, YouTube | Toggle the Papyrus font |
| `Alt+F` | YouTube | Toggle focus mode |
| `Alt+1` … `Alt+4` | YouTube watch page | Speed 1× / 1.5× / 2× / 3× (also saved as the default) |

The shortcuts read the physical key (`KeyboardEvent.code`) when the typed character is not a plain letter or digit. So macOS `Option` (which types `ß`, `π`…) and AZERTY digits work too.

---

## Notes and gotchas

- **Most settings apply on *Save*.** Endless scroll and the region override apply on the next page load.
- **Settings are per site.** They live in `localStorage`, so google.com, google.co.uk and youtube.com each keep their own copy. Moving them to `GM_setValue` would need a `@grant`, which would move the script out of page context and break the anti-tracking hooks.
- **SponsorBlock is the only feature that talks to a third party** (`sponsor.ajay.app`). Turn it off under *Skip & Clean* if you want none.
- **When a `/goto` link can't be resolved** (Google changed its page data), the blocklist falls back to the domain shown under the result.
- **On YouTube, `Alt+F` belongs to focus mode**, so it no longer opens Chrome's menu there. `Alt+E` still does.

---

## What changed in 4.1.0

These are the bugs in 3.7.0 that most users would have hit. The full list is in the changelog at the top of the script.

- **3.7.0 had been pasted through a Markdown renderer.** `'www.youtube.com'` became `'[www.youtube.com](https://www.youtube.com)'` in 5 places, so the old-UI module never ran and two link decoders never matched.
- **It confirmed dialogs by itself.** The "Still watching?" code hid and clicked *every* confirm dialog, including Unsubscribe and Delete playlist.
- **It broke YouTube's menus.** Nag removal deleted `<ytd-popup-container>`, which hosts every menu and dialog, until the next reload.
- **It could fast-forward your real video.** A leftover ad survey node made it seek the actual video to its end at 16×, muted. After real ads it left you at 1× and at volume 0.
- **It ran in every iframe.** You got a gear over reCAPTCHA, a second copy in live chat, and embedded players reloaded by the region setter.
- **Smaller bugs:**
  - the Shorts redirect built broken URLs;
  - endless scroll asked for page 2 again from page 3;
  - the AI Mode URL was stripped;
  - the grid showed 4 columns when you chose 3;
  - Papyrus turned icons into words;
  - the shortcuts were dead on macOS.

Each of these was reproduced in headless Chromium before the fix and checked after it: [`tests/harness.js`](./tests/harness.js) gives 1/29 on 3.7.0 and 29/29 on 4.1.0.

---

## Credit

Built on work from the userscript community:

- *Don't Track Me Google* (Rob--W, including its 4.30 `/goto` resolution);
- *YouTube Non-Rounded Design*;
- *Endless Google*;
- *YouTube and Google region setter*;
- *Simple Sponsor Skipper*;
- *youtube-classic* (adamlui);
- *YouTube Disable Autoplaying* (lumynou5);
- *YouTube NonStop*;
- *AdsBypasser*.

See [`CONTEXT.md`](./CONTEXT.md) for the architecture and the fragile parts.
