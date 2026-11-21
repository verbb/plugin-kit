import { createVueSfcPreview } from '../../../.vitepress/theme/components/createVueSfcPreview';
import Example from './browser-frame-devices.example.vue';
import exampleSource from './browser-frame-devices.example.vue?raw';

export default createVueSfcPreview({
    label: 'Devices',
    title: 'Browser frame with device buttons',
    example: Example,
    source: exampleSource,
});
