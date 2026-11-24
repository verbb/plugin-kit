import { createVueSfcPreview } from '../../../.vitepress/theme/components/createVueSfcPreview';
import Example from './state-panel-layouts.example.vue';
import exampleSource from './state-panel-layouts.example.vue?raw';

export default createVueSfcPreview({
    label: 'Page layout',
    title: 'State panel page layout on the control panel background',
    example: Example,
    source: exampleSource,
});
