# Bundled react-generic-select 0.3.0 (temporary)

The demo uses features that are not on npm yet: `renderOption` and full type
inference for `GenericMultiSelect`. npm currently serves 0.1.2, so this folder
holds the 0.3.0 build (`index.mjs`, `index.d.ts`) from the package repository.

`vite.config.ts` and `tsconfig.app.json` point the `react-generic-select` import
here. `package.json` still lists `^0.1.2`, which is installed but not used.

## Switching back to npm once 0.3.0 is published

1. `npm install react-generic-select@^0.3.0`
2. Delete this folder.
3. Remove the `react-generic-select` alias from `vite.config.ts` and the path
   from `tsconfig.app.json`.
4. Restore the `@source` line in `src/index.css`.
5. Remove the "not on npm yet" notes in `src/components/site/hero.tsx` and
   `src/components/site/playground.tsx`.
6. `npm run build`
