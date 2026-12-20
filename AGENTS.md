
## Phone app
- The Expo app in `expo/` shows the same content as the web app: after changing `src/lib/data.ts`, `brand.ts` or `socilet.ts`, run `bun scripts/export-phone-content.ts`, which regenerates `expo/lib/content.gen.json`, `expo/lib/icons.gen.ts` and `expo/assets/apps/`. Why: one source of content, and the phone cannot load the web app's relative asset URLs.
- A list page with detail pages is `<name>.index.tsx` beside `<name>.$param.tsx`. Why: a plain `<name>.tsx` becomes a parent without an Outlet and the detail page never renders.
