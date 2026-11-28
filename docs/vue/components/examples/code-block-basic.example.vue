<script setup lang="ts">
import { CodeBlock } from '@verbb/plugin-kit-vue/components';

const twig = `{% set results = craft.compass.search('staff', craft.app.request.getQueryParam('q') ?? '', {
    facets: ['department', 'type'],
    hydrate: true,
}) %}`;
</script>

<template>
    <CodeBlock language="twig" :code="twig" />
    <CodeBlock language="twig" :code="twig" wrap appearance="light" />
</template>
