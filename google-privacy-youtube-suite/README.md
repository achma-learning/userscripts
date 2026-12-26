# Google Privacy & YouTube Enhancement Suite

**A single userscript that makes Google and YouTube behave like tools instead of slot machines.**

On Google it removes click tracking, including the new encrypted `/goto` result links. It also cleans URLs, loads result pages one after another as you scroll and hides the sites you block. On YouTube it skips and mutes ads, removes Shorts, replaces the home feed with a search box, and skips sponsor segments. It also stops videos from playing on their own. If you customise YouTube with another extension (Unhook, for example), you can switch the whole YouTube side off.

- **Version:** 4.5.0
- **License:** MIT
- **Greasy Fork:** https://greasyfork.org/en/scripts/568928
- **Dependencies:** none. One file, no build step, no `@require`, `@grant none`.

> **Which line is this?** 4.5.0 continues the 3.x line you have installed (3.7.0 → 4.1.0 → 4.2.0 → 4.3.0 → 4.4.0 → 4.4.1 → 4.5.0). It does **not** include the extra features of the repo's 4.0.0 (study notes, resume playback, per-channel speed, A-B loop, session timer, diagnostics panel, ad-payload stripping). Its bug fixes are included. See [What changed in 4.5](https://github.com/achma-learning/userscripts/blob/main/google-privacy-youtube-suite/README.md#what-changed-in-45).

---

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open the script on [Greasy Fork](https://greasyfork.org/en/scripts/568928) and click **Install**. It then updates by itself.
3. Press **`Alt+S`** on Google or YouTube to open the settings. On Google Search there is also a ⚙ button in the bottom-right corner.

> Greasy Fork takes the script from this repo's `main` branch, so both have the same version.
>
> **To try a version before its release,** open [`Google Privacy & YouTube Enhancement Suite.js`](https://github.com/achma-learning/userscripts/blob/main/google-privacy-youtube-suite/Google%20Privacy%20%26%20YouTube%20Enhancement%20Suite.js) on its branch, click **Raw**, and copy everything into your userscript manager's editor. Copy from **Raw**, not from a chat or a Markdown page: those can turn web addresses inside the code into links and break it. Such a copy updates itself from Greasy Fork once a higher version is published there.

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
| **Endless scroll** | Loads result pages one after another as you scroll, following Google's own *Next* link. Only on plain result lists (All, Web, News, Videos, Forums, Books). It continues from the page you are on and stops at the last page, at a CAPTCHA or after 3 failed loads. Each page gets a *Page N* divider that links to it, and its thumbnails. The pager at the bottom follows the last page loaded. | on |
| **Search blocklist** | Hides results from domains you list (one per line, `https://` and paths are accepted). The optional *Social media* preset adds 6 domains. Matching uses the real link first, then the visible domain. | empty |
| **Region override** | Searches Google and YouTube as if from the country you name. Type its name or its 2-letter code: `Morocco`, `Maroc` (in a French browser) and `MA` all give `gl=MA`. The code is then added to every search. | off |
| **Papyrus font** (`Alt+P`) | Papyrus with larger text, on Google Search/News and YouTube only. Icons stay icons. Off means the sites' normal fonts. | off |

### YouTube

| Feature | What it does | Default |
|---|---|---|
| **Enable on YouTube** | Off: the suite leaves every YouTube page alone (no ad handling, no layout changes, nothing). `Alt+S` still opens the settings there, to switch it back on. Applies on reload. | on |
| **Ads** | Hides ad slots and clicks *Skip*. Unskippable ads are muted, blurred and fast-forwarded (16×). Afterwards your speed, mute state and volume come back. | on |
| **Anti-adblock / Premium nag** | Removes that one dialog and its dark backdrop, and resumes the video. Other menus and dialogs are not touched. | on |
| **"Still watching?"** | A small activity signal stops the prompt from appearing. If it appears anyway, it is answered only if it opened while you were idle, paused the video and has no *Cancel* button. Real questions (Unsubscribe, Delete…) are never answered for you. | on |
| **SponsorBlock skipper** | Skips sponsor segments (or also self-promo, intros, outros, previews, reminders). Only 4 hex characters of `SHA-256(videoId)` leave your browser. Segments submitted for a different video length are ignored. | on |
| **Anti-Shorts** | Hides Shorts shelves, tiles and guide entries. Shorts links open as normal watch pages, already at the click. | on |
| **Clean YouTube links** | Video, playlist and channel links and the address bar lose `&pp=` (it encodes your search), `&si=` and `&feature=`. A copied link is just `watch?v=ID`. `t`, `list`, `index` and `ab_channel` stay. | on |
| **Search-only home** | Replaces the home feed with a centred search box and links to Subscriptions, History, Watch later, Playlists and You. A video still playing in the miniplayer is paused. Not on YouTube Music. | on |
| **Autoplay next off** | Turns off *Up next* autoplay (playlists still advance). Channel trailers and the *Join* video are paused when they start by themselves. | on |
| **Block hover previews** | Thumbnails don't play on hover | on |
| **Old YouTube layout** | Reverts rounded corners and the post-2022 layout (www.youtube.com). It works by switching YouTube's experiment flags, and current YouTube can answer with an empty comments or recommendations column. Applies on reload. | off |
| **Focus mode** (`Alt+F`) | Hides the recommendations sidebar, end cards and end screens on watch pages. Comments stay. | off |
| **Hide comments** | Hides the comments section on watch pages | off |
| **Grid columns** | Videos per row on home/subscriptions (3–6). Smaller screens can lower it, never raise it. | 5 |
| **Remaining time** | Time left, adjusted for playback speed | on |
| **Default speed** (`Alt+1`–`4`) | 1× / 1.5× / 2× / 3×, applied through YouTube's own player, so its speed menu agrees | 1× |
| **Clean search results** | Hides "people also watched" shelves in YouTube search | on |
| **Hide AI features** | Hides YouTube's AI video summaries, the *Ask* button and its panel, and *Ask YouTube* in search. Chapters stay. | on |
| **Auto theater / auto fullscreen** | Opens watch pages in theater mode or fullscreen | off |
| **Reduce animations** | Removes ripples and transitions | off |

Embedded YouTube players on other sites get ad handling and SponsorBlock only. YouTube Music gets no search home, default speed, theater or fullscreen.

> **Want the recommendations?** Two switches remove them: *Focus mode* hides the sidebar next to a video, and *Search-focused home page* replaces the home feed. Both are in the panel (`Alt+S`). Focus mode is off by default since 4.2.0. The search home stays on by default.

---

## Keyboard shortcuts

| Key | Where | Action |
|---|---|---|
| `Alt+S` or `Ctrl+?` | everywhere | Open settings |
| `Esc` | settings | Close settings |
| `Alt+P` | Google Search/News, YouTube | Toggle the Papyrus font |
| `Alt+F` | YouTube | Toggle focus mode (hide recommendations) |
| `Alt+1` … `Alt+4` | YouTube watch page | Speed 1× / 1.5× / 2× / 3× (also saved as the default) |

The shortcuts read the physical key (`KeyboardEvent.code`) when the typed character is not a plain letter or digit. So macOS `Option` (which types `ß`, `π`…) and AZERTY digits work too.

---

## Notes and gotchas

- **Most settings apply on *Save*.** *Enable on YouTube*, *Old YouTube layout* and endless scroll apply on the next page load. The region override redoes the open search at once. On a video page it waits for the next page load, so your video doesn't restart.
- **Settings are per site.** They live in `localStorage`, so google.com, google.co.uk and youtube.com each keep their own copy. Moving them to `GM_setValue` would need a `@grant`, which would move the script out of page context and break the anti-tracking hooks.
- **SponsorBlock is the only feature that talks to a third party** (`sponsor.ajay.app`). Turn it off under *Skip & Clean* if you want none.
- **When a `/goto` link can't be resolved** (Google changed its page data), the blocklist falls back to the domain shown under the result.
- **On YouTube, `Alt+F` belongs to focus mode**, so it no longer opens Chrome's menu there. `Alt+E` still does. With *Enable on YouTube* off, `Alt+F` is Chrome's again.
- **Embedded players on other sites cannot see your youtube.com settings.** Browsers give a YouTube player inside another site its own storage, so it uses the defaults. With *Enable on YouTube* off, those players still get ad handling and SponsorBlock.
- **Endless scroll only stitches pages together.** The added pages are plain HTML: Google's scripts don't run in them, so "People also ask" boxes and *About this result* menus there don't open. Click the *Page N* divider to open that page normally.

---

## What changed in 4.5

**New: *Hide AI features*** (under *Skip & Clean*, on by default). It hides the AI summary under videos in search results, below the video and in its description, the *Ask* button and its side panel, and *Ask YouTube* in the search box. Chapters look similar and stay. Switch it off if you use these features.

The idea comes from [*youtube-classic*](https://codeberg.org/adamlui/youtube-classic). This version goes by the names YouTube gives those parts instead of the drawing of their sparkle icon. YouTube has since redrawn that icon, so rules that look for the old drawing miss the summaries in search results. Hiding those summaries was tested on live YouTube. The *Ask* parts were tested only on a copy, because YouTube did not show them to the signed-out test browser.

[`tests/harness.js`](https://github.com/achma-learning/userscripts/blob/main/google-privacy-youtube-suite/tests/harness.js) has a check for it (check 49): 49/49 pass on 4.5.0.

---

## What changed in 4.4

**4.4.1:** the settings panel has a second *Save & Close* button at the top, next to the title.

**4.4.0:**

- **The region override takes a country name or a code.** The field suggests countries as you type and shows the code it found under it. Case, accents and punctuation don't matter, and names in your browser's languages work too. Naming a country switches the override on, and *Save* applies it to the open search. If the name is unknown, the panel says so and stays open.
- **Which countries:** the 109 that [YouTube accepts](https://www.searchapi.io/docs/parameters/youtube/gl), plus every other country for Google Search. The panel marks those as *Google only*. The names come with the script and the browser, so nothing is looked up online.
- **Fixed: only the first search in a tab got the country.** The guard against reload loops remembered the path, `/search`, which is the same for every search. It now remembers the full address.
- **The script survives a paste through a chat.** Some chats and Markdown pages turn the text `www.youtube.com` into a link, inside the code as well. That broke 3.7.0, and it switches off the search-only home and part of the link cleaning in a 4.3.0 copied that way. The hostname checks are now written in a form those pages leave alone.

Each part has a check in [`tests/harness.js`](https://github.com/achma-learning/userscripts/blob/main/google-privacy-youtube-suite/tests/harness.js) (checks 42–48): 48/48 pass on 4.4.1, and 4.3.0 fails the 6 checks added in 4.4.0.

## What changed in 4.3.0

- **YouTube links no longer carry your search.** Every video link YouTube gives you ends in `&pp=…`. That value is a small base64-encoded record (protobuf), and on a link from a search results page it contains the search itself: `pp=ygUBdA%3D%3D` decodes to field 89 = `"t"`. Copy and share such a link and the person you send it to can read what you searched for. The new *Clean YouTube links* switch (*Links & Privacy*, on by default) removes `pp`, plus `si` (it ties a shared link to the account that shared it) and `feature` (where the click came from). None of the three changes what plays. Timestamps (`t`), playlists (`list`, `index`), highlighted comments (`lc`) and `ab_channel` (ad blockers allow-list channels with it) are kept.
- **Both ways of opening a video are covered.** A left click goes through YouTube's own router, which never looks at the link: it writes the address from its own data with `history.pushState`, so the suite cleans the address there. Hover, *Copy link address*, middle-click and drag use the link itself, so the suite cleans each link as YouTube writes it, and once more when you reach for it.

Each part has a check in [`tests/harness.js`](https://github.com/achma-learning/userscripts/blob/main/google-privacy-youtube-suite/tests/harness.js) (checks 39–41): 41/41 pass on 4.3.0, and 4.2.0 fails all 3 new ones.

## What changed in 4.2.0

- **Endless scroll stopped after one extra page.** It looked for Google's *Next* link in the fetched page only after removing the footer that holds it and moving the results out. It found nothing and concluded "last page". It now reads the link first and follows it, the way [Pagetual](https://github.com/hoothin/UserScripts/tree/master/Pagetual) does. Added pages also get their thumbnails back, and Google's ads and "Did you mean" are no longer repeated on each one.
- **Comments and recommendations disappeared on YouTube.** Two causes:
  - The old-layout module had never run in 3.7.0, because of a corrupted line. 4.1.0 fixed that line, so the module ran for the first time, and the experiment flags it sets can leave those columns empty on today's YouTube. It is now the opt-in *Old YouTube layout* switch.
  - Focus mode, on by default, hid both the sidebar and the comments. It is now off by default and hides only the recommendations. Comments have their own *Hide comments* switch.
- **New *Enable on YouTube* switch** for people who prefer another YouTube extension.
- **Papyrus is off by default.** Your saved settings get a one-time reset of Papyrus and focus mode, because a saved config stores the old defaults as if you had chosen them. Turn either back on with `Alt+P` / `Alt+F` and it stays on.
- **Broken icons on Google Maps** came from 3.7.0, which put Papyrus on every Google page, including Maps' icon font. Since 4.1.0 the suite doesn't touch Maps' fonts. If icons still break on 4.2.0, please report it.

Each of these has a check in [`tests/harness.js`](https://github.com/achma-learning/userscripts/blob/main/google-privacy-youtube-suite/tests/harness.js): 38/38 pass on 4.2.0. The 9 new checks fail on 4.1.0, except the Maps one, which already passed there (it fails on 3.7.0).

### Earlier: what changed in 4.1.0

These are the 3.7.0 bugs that most users would have hit. The full list is in the changelog at the top of the script.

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

---

## Credit

Built on work from the userscript community:

- [*Don't Track Me Google*](https://github.com/Rob--W/dont-track-me-google) (Rob--W, including its 4.30 `/goto` resolution);
- [*YouTube Non-Rounded Design*](https://greasyfork.org/scripts/453802-youtube-revert-ui-changes-before-late-2022-non-rounded-design);
- [*Endless Google*](https://openuserjs.org/scripts/tumpio/Endless_Google), and [*Pagetual*](https://github.com/hoothin/UserScripts/tree/master/Pagetual) (hoothin) for how 4.2.0 pages through Google;
- [*YouTube and Google region setter*](https://openuserjs.org/scripts/emmaexe/YouTube_and_Google_region_setter);
- [*Simple Sponsor Skipper*](https://greasyfork.org/scripts/453320-simple-sponsor-skipper);
- [*youtube-classic*](https://codeberg.org/adamlui/youtube-classic) (adamlui), also for the idea of hiding AI features;
- [*YouTube Disable Autoplaying*](https://gist.github.com/lumynou5/b036f405a0888bf9c3b9a3f560e36f3d) (lumynou5);
- [*YouTube NonStop*](https://github.com/lawfx/YoutubeNonStop);
- [*AdsBypasser*](https://adsbypasser.github.io/);
- [*Control Panel for YouTube*](https://soitis.dev/control-panel-for-youtube) (Jonny Buchanan), for showing where YouTube puts its AI parts.

See [`CONTEXT.md`](https://github.com/achma-learning/userscripts/blob/main/google-privacy-youtube-suite/CONTEXT.md) for the architecture and the fragile parts.
