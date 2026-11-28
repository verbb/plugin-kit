export const codeBlockPlaygroundMeta = {
    eyebrow: 'Components',
    title: 'CodeBlock',
    description: 'Read-only code with syntax highlighting and a copy button, for generated snippets such as Twig.',
} as const;

export const codeBlockPlaygroundSections = {
    dark: {
        title: 'Dark',
        description: 'The default appearance. Long lines scroll, with a fade at the right edge while there’s more.',
    },
    light: {
        title: 'Light',
        description: 'appearance="light" keeps the same layout, fade and copy button on a white block.',
    },
    narrow: {
        title: 'Narrow panel',
        description: 'In a 380px column, scrolling and wrap. Wrapped lines hang under their own indent.',
    },
    header: {
        title: 'Header and maximum height',
        description: 'label adds a header with the copy button in it. max-height scrolls long output under it.',
    },
    oneLine: {
        title: 'One line',
        description: 'Shell commands and HTTP requests, with the copy button centred.',
    },
} as const;
