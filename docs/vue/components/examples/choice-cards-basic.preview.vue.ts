import { createVueSfcPreview } from '../../../.vitepress/theme/components/createVueSfcPreview';
import Example from './choice-cards-basic.example.vue';
import exampleSource from './choice-cards-basic.example.vue?raw';

export default createVueSfcPreview({
    label: 'Choice cards',
    title: 'Choice cards',
    example: Example,
    source: exampleSource,
});
