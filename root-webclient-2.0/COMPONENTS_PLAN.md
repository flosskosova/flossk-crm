# Plan: Theme tokens & reusable UI components for root-webclient-2.0

## Goal

Find the theme colors and the repeated UI patterns in `root-webclient-2.0`, then turn them into a small
set of reusable Angular components. Examples are navbars, sidebars, modals, popovers, and buttons whose
variants come from the theme colors. After that, migrate the feature pages to use these components
without changing how the app looks.

## Current state (findings)

- **Stack:** Angular 22 with NgModules (`standalone: false`). Every feature (`dashboard`, `projects`,
  `events`, `wiki`, `chat`, `volunteers`, `pub`, `members`, `elections`, `finance`, `clock-in-log`,
  `admin`, `login`) is a lazy-loaded module. No shared/UI module exists yet.
- **Styling:** All styles live in one global file, [`src/styles.css`](src/styles.css), which uses
  short utility-style class names (`.btn`, `.panel`, `.tag`, and so on). No component has its own styles.
- **Markup:** The templates repeat the same blocks many times. Inline SVG icons are copied around.
  [`app.html`](src/app/app.html) alone has 16 inline SVGs, and the dashboard has 11.

### Theme tokens (from `:root` in `styles.css`)

| Group | Token | Light | Dark |
|---|---|---|---|
| Surfaces | `--paper` | `#F6F5EF` | `#0F0F0E` |
| | `--card` | `#FFFFFF` | `#191917` |
| | `--band` | `#ECEADF` | `#232320` |
| | `--line` | `#DFDCD0` | `#302F2A` |
| Text | `--ink` | `#141412` | `#F1F0E8` |
| | `--muted` | `#5E5C54` | `#A5A398` |
| Brand | `--brand` | `#FFF200` (FLOSSK yellow) | same |
| Top bar | `--bar` / `--bar-ink` / `--bar-muted` / `--bar-line` | `#141412` / `#F6F5EF` / `#B9B6AA` / `#3A3934` | same |
| Primary button | `--btn` / `--btn-ink` | `#141412` / `#FFF200` | `#FFF200` / `#141412` (inverted) |
| Status: ok | `--ok` / `--ok-bg` | `#17804A` / `#DCF3E5` | `#4FD18B` / `#12301F` |
| Status: warn | `--warn` / `--warn-bg` | `#7A5200` / `#FFF0B8` | `#F2C94C` / `#3A2F0B` |
| Status: bad | `--bad` / `--bad-bg` | `#A32D2D` / `#FBE4E4` | `#F19999` / `#3B1717` |
| Status: info | `--info` / `--info-bg` | `#1F5FBF` / `#E3EEFC` | `#7FB2FF` / `#122741` |
| Heatmap | `--g0`…`--g4` | `#E4E1D6` → `#141412` | `#262622` → `#FFF200` |
| Type | `--font`, `--display` | Helvetica Neue stack | same |
| Elevation | `--shadow` | `0 14px 36px rgba(20,20,18,.16)` | `…rgba(0,0,0,.5)` |

Problems with the current tokens:

- The dark-theme block appears twice, once under `prefers-color-scheme` and once under
  `[data-theme="dark"]`. The same is true of the `.av` dark override.
- Some colors are hard-coded instead of using tokens: `#141412` and `#FFF200` (strip, badge, tag,
  tier.t3, tile.grant, toast, openbox, calendar "today"), `#2ECC71`/`#77756C` (status dot),
  `#1E325C`/`#2F4A85`/`#DDE3F0` (chat sidebar), `#6FB6FF` (openbox), `#2B2B27` (extbar), and the
  scrim `rgba(10,10,9,.5)`.
- There are no radius or spacing tokens. The radii 4/5/7/8/10/12/14/20px are repeated by hand.

### Usage of repeated patterns (class counts across templates)

| Pattern | Classes | Where used |
|---|---|---|
| Page header | `.phead` + `.rule` + `h1` + `p.muted` + actions slot | 10 pages |
| Panel / card | `.panel` + `.ph` header (title + link/action) | 46 uses on 10 pages |
| Button | `.btn` with `.line`, `.brand`, `.quiet`, `.sm`, and `:disabled` | ~50 uses on 12 pages |
| Link button | `.lk` | login, app header |
| Tag / badge | `.tag` with `.ok`, `.warn`, `.bad`, `.info`, `.line` | ~50 uses on 9 pages |
| Tier pill | `.tier` with `.t1`, `.t2`, `.t3` | admin, members, dashboard |
| Avatar | `.av` sized by `--s` | ~35 uses (chat, members, projects, header…) |
| Progress bar | `.track` + `.fill` (`.okf`, `.mark50`) | 17 uses on 4 pages |
| Chip filter | `.chips` + `.chip.on` | members, projects, pub, volunteers |
| Segmented control | `.seg` + `button.on` | pub |
| Tabs | `.tabs` + `.tab.on` | admin, members |
| Checkbox | `label.check` + `input[type=checkbox]` | admin, pub, clock-in-log, projects |
| Form field | `label.f` + input/select/textarea, `.err`, `.hint` | login (more to come) |
| Table | `.tablewrap` + `table` | admin, clock-in-log, finance, volunteers |
| List / feed | `.list`, `.feed`, `.when` | 5 pages |
| App tile | `.tile`, `.tile.grant` | dashboard (11) |
| Member card | `.mcard` | members |
| Status dot | `.dot`, `.dot.on` | header, clock-in-log |

### Layout parts (navbars, sidebars, overlays)

- **Demo strip** (`.strip` + `.striplink`): the yellow announcement bar in `app.html`.
- **Top navbar** (`header.bar`): logo, breadcrumb (`.crumbs`), search button (`.barbtn` + `kbd`),
  hackerspace status pill (`.status`), and icon buttons (`.iconbtn` + `.badge`) that open popovers.
  There is a second, simpler version for logged-out users.
- **Popover / dropdown menu** (`.rel` + `.pop` + `.mi` + `hr`): used three times in the header (apps
  grid `.popgrid`, notifications, account menu). Open/close state is handled by hand in `App`.
- **Sidebars:**
  - The wiki sidebar (`.wiki aside`) is a light navigation list.
  - The chat sidebar (`.chat aside`) is a dark navy channel list with unread counts (`.un`).
  - The grid page layouts `.home`, `.side`, and `.trio` already have a sidebar column.
- **Overlays:** `.scrim` + `.modal`, the command palette (`.pal` + `.pi`), the drawer (`.drawer` +
  `.step` + `.tick`), and the toast (`.toast`). The CSS for these exists, but no template uses it
  yet. They are needed for the search (Ctrl K) and "Demo guide" buttons, so they belong in the
  component library.
- **Misc:** `.hero` / `.openbox`, `.stat`, `.cal` (calendar), `.graph` + `.legend` (heatmap),
  `.board` / `.col` / `.kc` (kanban), `.ext` / `.extbar` (embedded app frame), `.lock`.

## Proposed component library

Create `src/app/ui/ui-module.ts` (`UiModule`). Declare and export every component in it, and import
it into each feature module. Keep the existing global class names working while the migration is in
progress, so nothing breaks in the middle.

### 1. Theme foundation

- `src/styles/tokens.css`: one source of truth for all CSS custom properties. Add tokens for colors
  that are currently hard-coded (`--on-brand`, `--online`, `--offline`, `--scrim`, `--chat-bg`,
  `--chat-active`, `--chat-ink`, `--ext-bar`), radii (`--r-sm/md/lg/pill`), and spacing.
- Write the dark palette once, using a shared selector list
  (`:root[data-theme="dark"]` plus the `prefers-color-scheme` media query).
- `ThemeService` (signal-based): `theme = signal<'system'|'light'|'dark'>`. It sets
  `document.documentElement.dataset.theme` and saves the choice to `localStorage`.
- `ThemeToggleComponent` (`ui-theme-toggle`): goes in the account menu.

### 2. Primitives (variants driven by theme colors)

| Component | Selector | Inputs (signal inputs) | Replaces |
|---|---|---|---|
| Button | `button[ui-button]`, `a[ui-button]` (attribute selector keeps native semantics) | `variant: 'primary' \| 'line' \| 'brand' \| 'quiet' \| 'link' \| 'ok' \| 'warn' \| 'bad' \| 'info'`, `size: 'sm' \| 'md' \| 'lg'`, `block: boolean` | `.btn*`, `.lk`, login's inline `justify-content/padding` |
| Icon button | `button[ui-icon-button]` | `label` (aria), `badge?: number`, `tone: 'bar' \| 'surface'` | `.iconbtn` + `.badge` |
| Icon | `ui-icon` | `name`, `size` | the many inline `<svg>` blocks (central icon registry) |
| Tag | `ui-tag` | `tone: 'brand' \| 'ok' \| 'warn' \| 'bad' \| 'info' \| 'line'` | `.tag*` |
| Tier pill | `ui-tier` | `tier: 1 \| 2 \| 3` | `.tier.t*` |
| Avatar | `ui-avatar` | `initials`, `size` (px) | `.av` + inline `--s` |
| Avatar group | `ui-avatar-group` | `people[]`, `size`, `max` | projects/member stacks |
| Status dot | `ui-status-dot` | `on: boolean` | `.dot` |
| Progress | `ui-progress` | `value`, `max`, `tone: 'ink' \| 'ok'`, `threshold?` | `.track/.fill/.mark50` |
| Chip / chip group | `ui-chip-group` + `ui-chip` | `value` model, `options` | `.chips/.chip.on` |
| Segmented control | `ui-segmented` | `options`, `value` model | `.seg` |
| Tabs | `ui-tabs` + `ui-tab` | `value` model | `.tabs/.tab.on` |
| Checkbox | `ui-checkbox` | `label`, `checked` model (ControlValueAccessor) | `label.check` |
| Form field | `ui-field` | `label`, `error?`, `hint?`; projects the native control | `label.f`, `.err`, `.hint` |
| Eyebrow / rule | `ui-eyebrow`, `ui-rule` (or fold into page header) | – | `.eyebrow`, `.rule` |

### 3. Composites

| Component | Selector | Notes |
|---|---|---|
| Page header | `ui-page-header` | `title`, `subtitle`, `<ng-content select="[actions]">` for chips/buttons. Replaces `.phead` on 10 pages |
| Panel | `ui-panel` | `title?`, `[panel-action]` slot, `padding`. Replaces `.panel` + `.ph` (46 uses) |
| Data table | `ui-table` | Wraps `.tablewrap` + table styles. Columns are projected, with `align` support |
| List / feed | `ui-list`, `ui-feed-item` | `.list`, `.feed`, `.when` |
| App tile | `ui-app-tile` | `icon`, `title`, `subtitle`, `variant: 'default' \| 'grant'`, `routerLink` |
| Member card | `ui-member-card` | avatar + name + tier/tags |
| Stat | `ui-stat` | big number + label |
| Hint / callout | `ui-callout` | `tone` (band / info / warn) |

### 4. Navigation & layout ("navbars and sidebars")

| Component | Selector | Notes |
|---|---|---|
| Demo strip | `ui-announcement-bar` | brand-yellow strip with an action slot |
| Top navbar | `ui-navbar` | `logo`, `[navbar-start]` (breadcrumb), `[navbar-end]` slots. Sticky, uses `--bar*` tokens |
| Breadcrumb | `ui-breadcrumb` | `items: {label, link?}[]`. Derived from route titles (logic from `App.page`) |
| Search trigger | `ui-search-button` | Shows `Ctrl K`, opens the command palette |
| Status pill | `ui-status-pill` | dot + text (hackerspace open / closed) |
| Popover / dropdown | `ui-popover` + `ui-menu-item` + `ui-menu-divider` | Owns open/close, outside click, Escape, and focus return. Removes the manual `menu` signal and `closeOutside` from `App` |
| App launcher | `ui-app-launcher` | Grid of app links (`.popgrid`). Driven by one `APPS` config that also feeds the dashboard tiles |
| Notifications menu | `ui-notifications-menu` | List + "Mark all read" |
| Account menu | `ui-account-menu` | Profile, "view as" switcher, theme toggle, log out |
| Sidebar | `ui-sidebar` + `ui-sidebar-item` | `variant: 'light' \| 'dark'` (wiki = light, chat = dark navy), `active`, `count?` (unread badge). Replaces `.wiki aside` and `.chat aside` |
| Page layouts | `ui-layout` | `variant: 'home' \| 'side' \| 'trio' \| 'g2' \| 'g3'` around the existing grid classes |

### 5. Overlays

| Component / service | Notes |
|---|---|
| `ui-modal` + `ModalService` | Uses `.scrim` + `.modal`. Native `<dialog>` or a CDK-free focus trap, Escape/backdrop to close, `size`, `title`, footer slot |
| `ui-command-palette` | Uses `.pal` + `.pi`. Opened by Ctrl/Cmd+K and by the navbar search button. Searches the `APPS` config |
| `ui-drawer` | Uses `.drawer` + `.step` + `.tick`. Powers the "Demo guide · 0 of 11" button |
| `ToastService` + `ui-toast-outlet` | Uses `.toast.show`, with `tone` for ok/bad/info |

## Implementation steps

1. **Tokens:** Move the tokens into `styles/tokens.css`, remove the duplicated dark-mode blocks, and
   replace hard-coded colors with tokens. Check visually that light, dark, and system modes still
   look the same.
2. **Scaffold `UiModule`:** `ng g module ui` plus `ng g component ui/<name> --standalone=false`. Use
   signal `input()`/`model()`, `ChangeDetectionStrategy.OnPush`, and host bindings for variant
   classes, so the existing CSS keeps working.
3. **Icon registry:** Collect every inline SVG path into `ui/icons.ts` and build `ui-icon`.
4. **Primitives:** button, icon button, tag, tier, avatar, status dot, progress, chip, segmented
   control, tabs, checkbox, form field.
5. **Composites:** page header, panel, table, list, tile, member card, stat, callout.
6. **Shell:** Rebuild `app.html` from announcement bar, navbar, breadcrumb, search button, status
   pill, and popover menus (launcher, notifications, account). Add the shared `APPS` config.
7. **Sidebars:** Build `ui-sidebar` and migrate the wiki and chat pages to it.
8. **Overlays:** Add the modal service, command palette (wired to Ctrl K), demo-guide drawer, and
   toast service.
9. **Migrate pages one at a time,** in this order: login → admin → members → projects → events →
   volunteers → pub → clock-in-log → elections → finance → dashboard → wiki → chat. Import `UiModule`
   in each feature module.
10. **Clean up:** Delete global CSS rules that are no longer used, or move them into component
    styles (`ViewEncapsulation.None` or `:host`), and update the README with a component inventory.

## Verification

- `npm run build` passes after every step.
- `npm test` passes. Add focused specs only for components with behavior: button variant class
  mapping, popover outside-click/Escape, tabs/chips/segmented `model()` updates, checkbox CVA,
  modal focus/Escape, and the Ctrl K palette shortcut.
- Visual check with `npm start` in the browser: light, dark (`data-theme="dark"`), and system modes,
  at desktop and ≤760px widths, on every migrated page.
- Accessibility check: keyboard navigation through the menus, tabs, and modal; `aria-label`s are
  kept; focus-visible outline uses `--info`.

## Decisions

- Keep NgModules. The library is `UiModule` in [`src/app/ui/ui-module.ts`](src/app/ui/ui-module.ts),
  imported by `AppModule` and every feature module.
- Keep styles global. Components apply the existing classes through `host` bindings. Global CSS is
  still the source of layout, so unused-rule cleanup was not done.
- The chat navy palette is intentional. It is tokenized as `--chat-bg`, `--chat-ink`, `--chat-active`,
  and `--chat-muted`, not folded into the light/dark surface tokens.

## Status

Implemented. `npm run build` passes. This app has no `test` architect target, so `npm test` is not
part of the current project. Visual checks still belong in the browser: light, dark
(`data-theme="dark"`), system, and ≤760px.
