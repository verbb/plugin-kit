<script setup lang="ts">
import { BrowserFrame } from '@verbb/plugin-kit-vue/components';
</script>

<template>
    <BrowserFrame url="example.com/products/sample" dots="color" devices>
        <div style="padding: 1.5rem; display: grid; gap: 0.5rem;">
            <strong style="font-size: 1.25rem;">Page title</strong>
            <span>Your site’s content appears here.</span>
        </div>
    </BrowserFrame>
</template>
