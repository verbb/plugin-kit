<script setup lang="ts">
import { Badge } from '@verbb/plugin-kit-vue/components';
</script>

<template>
    <div style="display: grid; gap: 12px">
        <div style="display: flex; flex-wrap: wrap; gap: 8px">
            <Badge variant="green" marker="dot">Round</Badge>
            <Badge variant="orange" marker="icon" icon="clock">Round</Badge>
            <Badge variant="blue">Round</Badge>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px">
            <Badge variant="green" marker="dot" shape="square">Square</Badge>
            <Badge variant="orange" marker="icon" icon="clock" shape="square">Square</Badge>
            <Badge variant="blue" shape="square">Square</Badge>
        </div>
    </div>
</template>
