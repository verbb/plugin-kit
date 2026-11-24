import { createVueSfcPreview } from '../../../.vitepress/theme/components/createVueSfcPreview';
import Example from './setup-checklist-steps.example.vue';
import exampleSource from './setup-checklist-steps.example.vue?raw';

export default createVueSfcPreview({
    label: 'Setup checklist',
    title: 'Setup checklist',
    example: Example,
    source: exampleSource,
});
