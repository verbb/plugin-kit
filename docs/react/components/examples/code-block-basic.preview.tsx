// #region example
import { CodeBlock } from '@verbb/plugin-kit-react/components';

const twig = `{% set results = craft.compass.search('staff', craft.app.request.getQueryParam('q') ?? '', {
    facets: ['department', 'type'],
    hydrate: true,
}) %}`;

export function CodeBlockBasicExample() {
    return (
        <>
            <CodeBlock language="twig" code={twig} />
            <CodeBlock language="twig" code={twig} wrap appearance="light" />
        </>
    );
}
// #endregion example

import { stackStyle } from './exampleStyles';
import type { PreviewSourceDefinition } from '../../../.vitepress/theme/components/codeBlocks';

const preview: PreviewSourceDefinition = {
    label: 'Basic Usage',
    title: 'Generated Twig, dark and light',
    language: 'tsx',
    source: true,
    render: () => (
        <div style={stackStyle}>
            <CodeBlockBasicExample />
        </div>
    ),
};

export default preview;
