import { createVueSfcPreview } from '../../../.vitepress/theme/components/createVueSfcPreview';
import Example from './choice-cards-multiple.example.vue';
import exampleSource from './choice-cards-multiple.example.vue?raw';

export default createVueSfcPreview({
    label: 'Multiple choice cards',
    title: 'Multiple choice cards',
    example: Example,
    source: exampleSource,
});
