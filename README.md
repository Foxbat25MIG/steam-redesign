# Steam Dashboard Redesign

A redesign of the Steam desktop client's Library, Store and Community, by **Aditi (Adi)** for [designbyashish.com](https://designbyashish.com).
It started from my earlier Steam Dashboard project (v1), the current Steam client, and what players say about Steam in public reviews.

**Live pages**

| Page | What it is |
|---|---|
| [Project page](https://foxbat25mig.github.io/steam-redesign/) | Overview, approach and the interactive prototype in one page |
| [Prototype, full screen](https://foxbat25mig.github.io/steam-redesign/prototype.html) | The working dashboard: Library, Store, Community |
| [UI toolkit](https://foxbat25mig.github.io/steam-redesign/toolkit.html) | Every token and component the prototype is built from |
| [UI study](https://foxbat25mig.github.io/steam-redesign/study.html) | A measured audit of the first build, before and after |

---

## The problem

Most visits to Steam are about getting back into a game: resume in one click, and know the game is ready before pressing Play. Some visits go deeper: a library of hundreds of games, downloads and updates, achievements, stats, friends and the market. Today's client mixes both on every screen, so the simple visit is slow and the deep one is scattered.

## The approach

- **Layered screens.** The top of every screen answers “can I just play?”. Scrolling down leads into depth: the full library, stats, communities.
- **One loud thing per screen.** Only the main Play button glows (Steam blue and green turning around its edge) and presses like a key.
- **Every number can tell you more.** Charts answer the cursor with a tooltip, and stats switch between week, month, year and all time.
- **Everything leads somewhere.** Search, notifications, friends, the account menu, store pages, the cart and game page tabs all work. The few things that only exist in the real Steam app say so with a short message, so nothing feels dead.

## What's in the prototype

**Library**
- Ready to play: the game you were in, its progress and a Play button that shows if the game is ready (update, download, install, running).
- Jump back in, a backlog pick, friends playing now.
- Your library: tabs, sorting, grid and list. Clicking a game moves it into Ready to play; Game details opens the game page with a cover-to-page transition.
- Your stats: time played, when you played (pixel-block chart), most played, genres, Steam level, completion, achievements by rarity, weekly challenges and a 12-month heatmap, with Week / Month / Year / All time.
- Game pages: play time per month, progress or competitive stats that follow the game, “Jump into” activity cards, hours compared with friends and the average player, plus DLC, Community hub, Discussions, Guides and Support tabs (with a working file check and refund check).

**Store**
- Deals on games you care about, picks that say why, a discovery queue, popular games, top sellers.
- 40+ games from the Steam catalogue, browsable by Steam's own categories (Action, Adventure, RPG, Strategy, Simulation, Sports & Racing, Casual, Free to Play, Co-op, Open World, Survival, Indie).
- A page for every game, and a cart with a purchase flow.

**Community**
- Friends online with Join, Spectate and Invite, a live broadcast, friend activity.
- Discord: connect, authorize, then see who is in voice and join.
- Community Market: a watchlist with sparklines, a price chart (7D, 30D, 1Y) you can point at, sales volume, Buy, Sell and price alerts.
- Workshop, discussions, screenshots.

**Top bar**
- Search across your library, the store and friends (Ctrl K).
- Notifications, downloads, a Steam-style friends list with a menu on every player card and your status, an account menu, Big Picture.

## Design system

Defined once in `ui.css` and `ui.js`, shown in the toolkit.

- **Colour:** Steam's palette on a near-black base. Data uses one hue only, five steps of Steam blue (`--d0` to `--d4`); green and orange only mark change.
- **Type:** Figtree for text, JetBrains Mono for small labels.
- **Spacing:** 4, 8, 12, 16, 24, 32, 48.
- **Corners:** concentric, following Apple's design language: thumbs 10, covers 14, tiles 20, and inner corners are the outer corner minus the gap.
- **Buttons:** three heights (44, 36, 30); buttons in one row always share a height.
- **Motion:** a duration scale after the Porsche Design System (0.25 s hover and popovers, 0.4 s slides, 0.6 s panels, 1.2 s data). Menus and dialogs open like Call of Duty menus: a line draws across, then the rounded box opens from it.
- **Icons:** Pixelarticons, on a 24 px pixel grid. Players get generated pixel avatars.
- **Accessibility:** visible keyboard focus, tooltips on focus as well as hover, reduced motion respected.

## UI study

After the first build I measured every screen at 1440 × 900 instead of judging by eye, and turned each problem into a rule. Results:

| Check | Before | After |
|---|---|---|
| Button rows mixing heights | 7 | 0 |
| Tiles with empty space | 8 | 0 |
| Images below 2× resolution | 23 | 0 |
| Images with square corners | 18 | 0 |
| Action columns with ragged edges | 4 | 0 |
| Colours used in charts | 8 | 1 hue |
| Buttons with no response (click audit) | 6 | 0 |

## Files

| File | What it holds |
|---|---|
| `index.html` | Project page |
| `prototype.html` | The prototype (generated) |
| `toolkit.html` | UI toolkit |
| `study.html`, `study/` | UI study and its before screenshots |
| `ui.css`, `ui.js` | Shared tokens, components, menus, dialogs, toasts, tooltips |
| `icons.js` | Pixel icons and pixel avatars |
| `art/` | Images from the original v1 project |

## Notes

- A personal, non-commercial portfolio project. Steam and the Steam logo belong to Valve. Game art loads from Steam's own image servers and belongs to its publishers.
- Prices, reviews, friends, stats and market data are sample data for the prototype.
- Pixelarticons by Gerrit Halfmann, MIT licence.
- Hosted on GitHub Pages; this repository is the test site before the page replaces designbyashish.com/steam.
