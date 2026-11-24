<script setup lang="ts">
import { Button, StatePanel } from '@verbb/plugin-kit-vue/components';
</script>

<template>
    <!-- The page layout sits straight on the control panel's page background, so the preview shows it on that grey. -->
    <div style="width: 100%; padding: 1.5rem; border-radius: 5px; background: var(--pk-color-gray-100); box-sizing: border-box;">
        <StatePanel layout="page" heading="No reports yet">
            Reports you create appear here.
            <Button slot="actions" variant="primary">New Report</Button>
        </StatePanel>
    </div>
</template>
