# `@verbb/plugin-kit-core`

Shared utilities and Craft CP host integration for Plugin Kit. Framework adapters and `@verbb/plugin-kit-web` depend on this package; most apps get it transitively.

## Install

```bash
npm install @verbb/plugin-kit-core
```

## What you get

| Area | Examples |
|------|----------|
| Host bridge | `setHostBridge`, `getHostBridge`, Craft request / selector helpers |
| Portal helpers | `setPortalContainer`, `getPortalMountNode`, … |
| Utils | string/handle helpers, markdown, query, collections, promises |
| Tooling | `@verbb/plugin-kit-core/eslint/*`, `@verbb/plugin-kit-core/prettier/*` |

## Host bridge

Prefer the adapter helpers when you use React/Vue:

```ts
import { createCraftHostBridge, PluginKitProvider } from '@verbb/plugin-kit-react/utils';
// or from '@verbb/plugin-kit-vue/utils' / '/app'

<PluginKitProvider hostBridge={createCraftHostBridge()} … />
```

Low-level (vanilla / custom bootstrap):

```ts
import { setHostBridge } from '@verbb/plugin-kit-core';

setHostBridge({
  request: (method, action, config) => Craft.sendActionRequest(method, action, config),
  // …
});
```

Skip the bridge when the screen only uses UI primitives.

## ESLint presets

The presets don't install ESLint or its plugins. Add `eslint` and the packages used by each preset you import to your project's dev dependencies.

| Preset | Packages |
|--------|----------|
| `config.base.js` | `@eslint/js`, `globals` |
| `config.react-hooks.js` | `eslint-plugin-react-hooks` |
| `config.typescript-only.js` | `@typescript-eslint/parser`, `@typescript-eslint/eslint-plugin` |
| `config.vite-react.js` | `eslint-plugin-react-refresh` |
| `config.react.js` | The packages for `config.base.js` and `config.react-hooks.js` |
| `config.typescript.js` | The packages for `config.base.js` and `config.typescript-only.js` |
| `config.react-typescript.js` | The packages for `config.base.js`, `config.react-hooks.js` and `config.typescript-only.js` |

The Prettier config has no dependencies of its own.

## Docs

Shared concepts live under the Web / React / Vue guides on [docs.verbb.io/plugin-kit](https://docs.verbb.io/plugin-kit/).
