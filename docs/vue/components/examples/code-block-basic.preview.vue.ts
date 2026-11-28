import { createVueSfcPreview } from '../../../.vitepress/theme/components/createVueSfcPreview';
import { stackStyle } from './exampleStyles';
import Example from './code-block-basic.example.vue';
import exampleSource from './code-block-basic.example.vue?raw';

export default createVueSfcPreview({
    label: 'Basic Usage',
    title: 'Generated Twig, dark and light',
    example: Example,
    source: exampleSource,
    wrapStyle: stackStyle,
});
