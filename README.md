# Angular App Template

A production-ready Angular 18+ starter template with standalone components, signals-based reactivity, NgRx SignalStore for state management, light/dark theming, and lazy-loaded routes.

## Stack

| Layer | Technology |
|---|---|
| Framework | Angular 18 (standalone, no NgModules) |
| State | NgRx SignalStore 18 |
| HTTP | Angular HttpClient with `withFetch()` |
| Routing | Angular Router with `withComponentInputBinding()` |
| Styling | Global SCSS with CSS custom properties (light/dark theme) |
| Tests | Karma + Jasmine |

## Features

- **Standalone components** — no `NgModule` boilerplate
- **NgRx SignalStore** — reactive state with `withState`, `withComputed`, `withMethods`
- **Lazy-loaded routes** — every page is code-split by default
- **`withComponentInputBinding()`** — route params bound directly as component `input()`
- **Light/dark theme** — toggled via `ThemeService`, persisted to `localStorage`
- **New control flow** — `@if`, `@for`, `@empty` throughout

## Project structure

```
src/
├── app/
│   ├── components/
│   │   └── nav/              # Global navigation bar with theme toggle
│   ├── pages/
│   │   ├── posts/            # Posts list page
│   │   ├── post-detail/      # Single post page (route param via input())
│   │   └── not-found/        # 404 catch-all
│   ├── services/
│   │   └── theme.service.ts  # Light/dark theme, persisted to localStorage
│   ├── stores/
│   │   └── posts.store.ts    # NgRx SignalStore — posts state, HTTP load
│   ├── app.component.ts
│   ├── app.config.ts         # provideRouter, provideHttpClient
│   └── app.routes.ts         # Lazy-loaded route definitions
├── styles.scss               # CSS custom properties, global resets
└── index.html
```

## Getting started

```bash
npm install
npm start        # dev server at http://localhost:4200
npm run build    # production build
npm test         # unit tests
npm run lint     # lint
```

## Adding a new page

1. Create the component under `src/app/pages/<name>/`
2. Add a lazy route in `app.routes.ts`:
   ```ts
   {
     path: 'name',
     loadComponent: () =>
       import('./pages/name/name.component').then(m => m.NameComponent),
   }
   ```

## Adding a new store

Create a file under `src/app/stores/` using the NgRx SignalStore pattern:

```ts
export const MyStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ ... }) => ({ ... })),
  withMethods((store, http = inject(HttpClient)) => ({ ... }))
)
```

## Theme

CSS variables are defined in `src/styles.scss` under `:root` (light) and `[data-theme="dark"]`. `ThemeService` toggles the `data-theme` attribute on `<html>` and persists the choice to `localStorage`.
