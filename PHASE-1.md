# The Misfit Manual — Phase 1

This is a **patch**, not a replacement project. It contains only new and changed files.
Nothing has been pushed to GitHub or deployed.

## Apply the patch

1. Stop your running development server with Ctrl+C.
2. From the project root, run `pwd` and `ls` to verify you see `package.json`, `src` and `static`.
3. Place the ZIP in Downloads. Extract its contents into the existing project root:

   ```bash
   unzip -o ~/Downloads/misfit-manual-phase-1.zip -d .
   ```

   `-o` overwrites matching files; `-d .` selects your current directory as the destination.
   Back up or commit your local changes first if you modified the initial starter files.
   You can also extract the ZIP in Finder and merge the folders manually.
4. Run:

   ```bash
   npm run check
   npm run dev
   ```

   Open the address printed by Vite. The original package.json and lockfile have not been changed.
   If dependencies are missing, run `npm ci`.

## Where everything goes

- `src/routes/+layout.svelte`: shared header, clocks, main content and footer on every page.
- `src/routes/+page.svelte`: homepage, composed from the components below.
- `src/routes/layout.css`: global purple, gold and science-fiction tactical styling; responsive grids.
- `src/routes/[section]/+page.ts`: finds a category using its URL slug; unknown URLs return 404.
- `src/routes/[section]/+page.svelte`: reusable category landing page, with the weekly event overview for /events.
- `src/lib/components/`: Header, ServerClock, DailyBriefing, NavigationCard, SearchBar and WebsiteShortcut.
- `src/lib/data/navigation.ts`: categories, artwork names, keywords, colors and topic descriptions.
- `src/lib/data/events.ts`: weekly VS strategy, focus/save lists, preparation and speed-up cheat sheet.
- `src/lib/utils/time.ts`: shared clock state, server offset/reset math, event day and countdown.
- `static/images/web/`: optimized WebP copies of all 13 supplied artwork files. SvelteKit serves static assets from the website root.

The two original filename typos are present in your uploaded project:
`woodmark.png` and `tactical-airship..png`. The patch uses corrected WebP names and leaves the source PNGs untouched.
If you want to clean up the sources too, these are optional commands from the project root:

```bash
mv static/images/branding/woodmark.png static/images/branding/wordmark.png
mv static/images/navigation/tactical-airship..png static/images/navigation/tactical-airship.png
```

There is no missing configuration: this specific SvelteKit version configures its adapter and compiler options inside `vite.config.ts`. No separate `svelte.config.js` is required.

## A little Svelte and TypeScript lesson

- **Components**: each .svelte file owns a focused job. NavigationCard gets a typed Category via `$props()` and displays it. The homepage loops through the array using `{#each}`, so adding a new category doesn't require duplicating markup.
- **TypeScript types**: Category and DuelDay are contracts describing the shape of our data. The compiler catches missing fields or incorrect data types before the app runs.
- **State**: `$state` tracks values that change (search text, open menus, settings form).
- **Derived state**: `$derived` recomputes search results when the query changes. There is no backend or search package.
- **Stores**: the clock store is shared between the header and daily briefing. As time updates, subscribed components update too.
- **onMount**: browser-only code starts the timer after the component mounts, reads localStorage, and returns a cleanup function that stops the interval.
- **Dynamic routes**: [section] is a parameter rather than ten duplicated pages. +page.ts looks up the category and provides typed data to +page.svelte.
- **CSS**: the theme variables keep colors consistent; CSS Grid switches between two columns on smaller screens and five on desktop. Artwork uses its own accent color per tile.
- **Static assets**: the file static/images/web/hero-banner.webp is accessed as /images/web/hero-banner.webp in the browser.

## Timing and data caveats

The observed game clock was 22:26 at 16:26 Pacific standard time, implying UTC−02:00. The clock, daily reset, and VS day now use this same fixed server offset worldwide; midnight server time is the reset. No live game API or official timezone has been verified, so the fixed-offset assumption can be revised centrally in `src/lib/utils/time.ts` if new observations differ. Local time uses the visitor's device timezone; the gear changes only the display format, which is saved on the device. The older per-device reset and offset settings are ignored so all players share the same schedule. Monday through Saturday VS themes and Sunday preparation still follow `data/events.ts`.

The Day 1–6 focus/save lists come from the supplied screenshots and our discussion. Recommendations are strategic guidance, not game restrictions. The site doesn't pretend to know live Arms Race windows or player-specific point multipliers. These are follow-up work. The non-event pages are landing pages with planned topics, not finished guides; searching currently searches category keywords and VS-day summaries only. Full glossary, reference content, calculators, bookmarks and exact scoring tables are later phases.

The shortcut offers a Windows .url download and device-specific instructions. It does not install a PWA. A shortcut created on localhost points to localhost, so replace it once you have a published URL.

## Verification

- npm ci: passed using your existing lockfile.
- npm run check: passed with zero errors or warnings.
- npm run build: passed (adapter-auto reports no production target because this is not deployed).
- HTTP smoke test: all category routes, artwork assets, weekly day panels, speed-up table and unknown route handling.
- Clock tests: server midnight, Sunday/Monday rollover, winter/summer UTC instants, and countdown boundaries.
- Browser/device interaction testing was not completed because the workspace Chromium executable was missing. Please verify the following locally.

### Your local acceptance checklist

- Open homepage on desktop, then use browser developer tools to emulate a 390px wide phone. Check that all 10 cards are visible and no horizontal scrolling is needed.
- Scroll down and confirm the server/local/reset bar remains visible.
- Search for "radar", "HQ", "shards" and "speed-ups". Click a result.
- Open the settings gear, choose the 12-hour display format, and reload to verify that the preference is retained. Server reset is the same for everyone.
- Open Event Center and jump to each day. Check the focus list, save list and speed-up chart.
- Open the shortcut options. On desktop, inspect the downloaded .url or copy the link. Do not install an app.
- Click Home and all navigation tiles, including Resources & Economy and Field Glossary.

Once you are happy with Phase 1, review the changes with `git status` before committing. Nothing was pushed or deployed for you.
