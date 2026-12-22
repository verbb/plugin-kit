<script setup lang="ts">
import { Avatar } from '@verbb/plugin-kit-vue/components';
</script>

<template>
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px">
        <span style="display:inline-flex;align-items:center;gap:8px">
            <Avatar :size="20" full-name="Mia Chen" :user-id="3" />
            20px
        </span>
        <span style="display:inline-flex;align-items:center;gap:8px">
            <Avatar :size="24" full-name="Sam Lee" :user-id="7" />
            24px
        </span>
        <span style="display:inline-flex;align-items:center;gap:8px">
            <Avatar :size="32" full-name="Alex Morgan" :user-id="12" />
            32px
        </span>
        <span style="display:inline-flex;align-items:center;gap:8px">
            <Avatar :size="48" full-name="Jordan Price" />
            48px
        </span>
    </div>
</template>
