<script setup lang="ts">
import { ref } from 'vue';
import { ChoiceCard, ChoiceCards } from '@verbb/plugin-kit-vue/components';

const finishes = [
    { value: 'oak', label: 'Oak', description: 'Light, open grain.', background: 'linear-gradient(135deg, #d9b88a, #c49a64)' },
    { value: 'walnut', label: 'Walnut', description: 'Dark and even.', background: 'linear-gradient(135deg, #7a5536, #5a3c25)' },
    { value: 'ash', label: 'Ash', description: 'Pale with a strong figure.', background: 'linear-gradient(135deg, #eadfca, #d8c7a6)' },
];

const selected = ref<string[]>(['oak']);

function onChange(event: CustomEvent<{ value: string[] }>) {
    selected.value = event.detail.value;
}
</script>

<template>
    <ChoiceCards
        label="Finishes"
        instructions="Choose any that apply."
        name="finishes[]"
        columns="auto"
        indicator="end"
        multiple
        :value="selected"
        @pk-change="onChange"
    >
        <ChoiceCard v-for="finish in finishes" :key="finish.value" :value="finish.value" media-position="top">
            <span slot="media" :style="{ display: 'block', height: '76px', borderRadius: '4px', background: finish.background }"></span>
            {{ finish.label }}
            <span slot="description">{{ finish.description }}</span>
        </ChoiceCard>
    </ChoiceCards>
</template>
