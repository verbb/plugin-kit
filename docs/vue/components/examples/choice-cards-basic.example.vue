<script setup lang="ts">
import { ref } from 'vue';
import { ChoiceCard, ChoiceCards } from '@verbb/plugin-kit-vue/components';

const mode = ref('password');

function onChange(event: CustomEvent<{ value: string }>) {
    mode.value = event.detail.value;
}
</script>

<template>
    <ChoiceCards
        label="Protect Control Panel"
        name="cpProtectionMode"
        :columns="3"
        :value="mode"
        @pk-change="onChange"
    >
        <ChoiceCard value="off">
            Off
            <span slot="description">Craft's login page is open to everyone.</span>
        </ChoiceCard>
        <ChoiceCard value="password">
            Password prompt
            <span slot="description">Visitors enter the site password first.</span>
        </ChoiceCard>
        <ChoiceCard value="allowedIpsOnly">
            Allowed IPs only
            <span slot="description">Everyone else gets a 404, signed-in users included.</span>
        </ChoiceCard>
    </ChoiceCards>
</template>
