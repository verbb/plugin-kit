<script setup lang="ts">
import { Avatar } from '@verbb/plugin-kit-vue/components';
const photo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23c9d8c5' d='M0 0h32v32H0z'/%3E%3Ccircle cx='16' cy='12.5' r='6' fill='%238d6b52'/%3E%3Cpath d='M4 32c1-8 6-11 12-11s11 3 12 11Z' fill='%233f5d73'/%3E%3C/svg%3E";
</script>

<template>
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px">
        <span style="display:inline-flex;align-items:center;gap:8px">
            <Avatar full-name="Mia Chen" :user-id="3" :photo="photo" />
            Photo
        </span>
        <span style="display:inline-flex;align-items:center;gap:8px">
            <Avatar full-name="Alex Morgan" :user-id="12" />
            Account
        </span>
        <span style="display:inline-flex;align-items:center;gap:8px">
            <Avatar full-name="Jordan Price" />
            Guest
        </span>
        <span style="display:inline-flex;align-items:center;gap:8px">
            <Avatar icon="gear" />
            API client
        </span>
    </div>
</template>
