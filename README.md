# Kylar Studio frontend

A design-review workspace: projects with versioned screens, reviews with pinned comments and approvals, issues, releases, members, notifications and settings.

React 18, strict TypeScript, Vite, Tailwind CSS v4 and React Router. There are no other runtime dependencies. All data is mock data behind fetch functions, so the app runs without a backend.

```bash
npm install
npm run dev         # http://localhost:5173
npm run typecheck   # tsc --noEmit
npm run build       # typecheck, then production build into dist/
npm run preview     # serve the production build
```

## Folder structure

```
src/
  config/        App-wide data: navigation, copy, status and label lookups, settings
  styles/        tokens.css (design tokens), tailwind.css (token → utility mapping), base.css
  components/
    ui/          Dumb, reusable components (Button, Modal, Table…). Never fetch.
    layout/      The app shell: sidebar, top bar, breadcrumb, search, skip link
  features/      One folder per product area, each with its own types, data, hooks and components
  pages/         Thin route components. They only compose feature components.
  hooks/         Shared hooks (useAsync, useUrlFilters, useTheme…)
  lib/           Pure helpers with no React (time formatting, markdown, storage…)
  context/       Toast provider
  router.tsx     Builds the router from config/navigation.ts
```

### Inside a feature

```
features/reviews/
  types.ts         Data shapes
  data.ts          Mock data and fetch/mutation functions (the only file to swap for a real API)
  hooks.ts         useReviews(), useReviewActions()… components read data through these
  filters.ts       Pure filtering and sorting
  access.ts        Who may do what (pure functions)
  components/      One component per file, named after the file
```

The rule that holds everything together: **components never fetch, hooks do.** A component calls a hook such as `useReviews()` and renders its `loading`, `error` or `success` state, usually through `<AsyncView>`. To connect a real API, change the function bodies in `data.ts`. Nothing above it changes.

After a mutation, the data module calls `bumpDataVersion(TOPIC)`. Every hook that reads that topic refetches, so a star toggle updates the sidebar and a decision updates review counts.

## Conventions

- **Tokens only.** Colours, fonts, radii and spacing are CSS variables in `src/styles/tokens.css` and are exposed to Tailwind as named utilities (`bg-surface`, `text-fg-muted`). Never write a hex value in a component.
- **Dark mode is a second set of token values** under `[data-theme="dark"]`, not duplicate components. The theme is resolved by a small script in `index.html` before first paint.
- **All user-facing text lives in `src/config/copy.ts`.**
- **Variants are lookup objects**, never long `if/else` chains (see `buttonStyles.ts`, `config/status.ts`, `config/labels.ts`).
- **Permissions** are one table in `features/session/permissions.ts`. Use `usePermission()` in components. For controls that a role cannot use, `PermissionButton` and `PermissionLink` show them disabled with the reason in a tooltip. Use the account menu's "Preview as" to try each role.
- **Filters live in the URL** (`useUrlFilters`), so views survive a reload and can be shared.
- **Accessibility:** skip link, focus moves to the page on navigation, native `<dialog>` for modals, visible focus rings, `prefers-reduced-motion` respected, and live regions for async lists. The app was scanned with axe-core (WCAG 2.1 AA and best practices) on every route in light and dark with no violations.

## How to add a page

Add one entry to `src/config/navigation.ts`. The router, sidebar, mobile tab bar, account menu and breadcrumbs are all generated from that list.

```ts
{
  id: 'insights',
  path: '/insights',
  label: copy.nav.insights,       // add the string to config/copy.ts
  icon: 'layers',                 // any name from components/ui/iconPaths.ts
  placement: 'sidebar',           // 'sidebar' | 'account' | 'hidden'
  section: 'workflows',           // required for 'sidebar'
  component: lazy(() => import('@/pages/InsightsPage')),
}
```

Then create `src/pages/InsightsPage.tsx` with a default export that composes feature components:

```tsx
export default function InsightsPage() {
  return (
    <>
      <PageHeader title={copy.nav.insights} />
      <InsightsBrowser />
    </>
  );
}
```

Pages are code-split automatically because each `component` is a lazy import.

- **Detail pages** use `placement: 'hidden'`, a `parentId` (for the breadcrumb trail) and, if the URL names an item, `crumbParam` and optionally `crumbFormat`.
- **A count badge** in the sidebar comes from a `countKey` that matches a field in `features/navigation/types.ts`.
- **A tab on a project page** is one more entry in the `tabs` list in `pages/ProjectPage.tsx`.
- **A section on the settings page** is one more entry in the `sections` list in `pages/SettingsPage.tsx`.

## How to add a component

1. **Pick the home.** If it is generic and has no data, it goes in `components/ui/`. If it belongs to a product area, it goes in `features/<name>/components/`. App chrome goes in `components/layout/`.
2. **One component per file**, named after the file (`ReviewRow.tsx` exports `ReviewRow`).
3. **Take props, render, stay dumb.** UI components never fetch or read the session. Feature components read data through that feature's hooks.
4. **Use tokens and copy.** Utilities such as `bg-surface` and `text-fg-muted`, and strings from `copy.ts`.
5. **Variants as lookups.**
   ```ts
   const tone: Record<Tone, string> = { success: '…', danger: '…' };
   ```
6. **Memoise list items** with `memo()` and keep callbacks stable with `useCallback` in the parent.
7. **Accessibility:** a visible label or `aria-label`, keyboard operation, and `role`/`aria-*` only where native elements do not already say it.

## How to add a feature

Create `src/features/<name>/` with `types.ts`, `data.ts` (mock data behind `simulateRequest`), `hooks.ts` and `components/`. Export a `<NAME>_TOPIC` from `data.ts` and call `bumpDataVersion` after each mutation. Compose it from a thin page.

## Mock-data notes

- Edits live in memory and reset on reload.
- `simulateRequest` adds a short delay and fails with `OfflineError` when the browser is offline, so loading, error and offline states are all exercised.
- The account menu's "Preview as" switches between designer, manager, developer and admin.

## Not included

Sign-in and sign-up, onboarding, the full-screen screen viewer, Figma import and file upload, a visual diff of screen versions, @mentions, and the command palette. The screen preview in a review is a placeholder frame that supports pinned comments.
