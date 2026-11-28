<script setup lang="ts">
import { Badge } from '@verbb/plugin-kit-vue/components';
</script>

<template>
    <div style="display: grid; gap: 12px">
        <div style="display: flex; flex-wrap: wrap; gap: 8px">
            <Badge variant="red" marker="dot" uppercase>2 failed to index</Badge>
            <Badge variant="green" marker="dot" uppercase>Up to date</Badge>
            <Badge variant="orange" marker="dot" uppercase>Deleted field</Badge>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px">
            <Badge variant="orange" marker="icon" icon="clock">2 waiting</Badge>
            <Badge variant="orange" marker="icon" icon="triangle-exclamation">Deleted field</Badge>
            <Badge variant="red" marker="icon" icon="triangle-exclamation">2 failed to index</Badge>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px">
            <Badge variant="blue">Beta</Badge>
            <Badge>12 entries</Badge>
            <Badge variant="purple">Templates only</Badge>
        </div>
    </div>
</template>
