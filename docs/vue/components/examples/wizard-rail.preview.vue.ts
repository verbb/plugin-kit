import { createVueSfcPreview } from '../../../.vitepress/theme/components/createVueSfcPreview';
import Example from './wizard-rail.example.vue';
import exampleSource from './wizard-rail.example.vue?raw';

export default createVueSfcPreview({
    label: 'Rail',
    title: 'Rail wizard layout',
    example: Example,
    source: exampleSource,
});
