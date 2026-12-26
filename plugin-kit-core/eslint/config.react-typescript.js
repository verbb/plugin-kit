import baseConfig from './config.base.js';
import reactHooksConfig from './config.react-hooks.js';
import typescriptConfig from './config.typescript-only.js';

export default [
    ...baseConfig,
    ...typescriptConfig,
    ...reactHooksConfig,
];
