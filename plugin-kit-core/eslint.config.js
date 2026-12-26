import baseConfig from './eslint/config.base.js';
import typescriptConfig from './eslint/config.typescript-only.js';

import { defineConfig } from 'eslint/config';

export default defineConfig([
    ...baseConfig,
    ...typescriptConfig,
]);