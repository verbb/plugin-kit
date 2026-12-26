import baseConfig from './config.base.js';
import { createReactHooksConfig } from './config.react-hooks.js';

export default [
    ...baseConfig,
    ...createReactHooksConfig({
        jsxFiles: ['**/*.{js,jsx}'],
        hookFiles: ['**/use*.js', '**/*Hook*.js'],
    }),
];
