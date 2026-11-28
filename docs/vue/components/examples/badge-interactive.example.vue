<script setup lang="ts">
import { ref } from 'vue';
import { Badge } from '@verbb/plugin-kit-vue/components';

const opened = ref(0);
</script>

<template>
    <div style="display: flex; flex-wrap: wrap; gap: 8px">
        <Badge variant="red" marker="dot" uppercase button @click="opened++">
            2 failed to index
        </Badge>
        <Badge variant="orange" marker="icon" icon="triangle-exclamation" href="#links-and-buttons">
            Deleted field
        </Badge>
        <span v-if="opened > 0">Opened the failures {{ opened }} times.</span>
    </div>
</template>
