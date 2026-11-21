<script setup lang="ts">
import { ref } from 'vue';
import { Wizard, WizardStep } from '@verbb/plugin-kit-vue/components';

const step = ref('team');
</script>

<template>
    <Wizard
        layout="rail"
        :value="step"
        cancel-label="Cancel"
        @pk-step-change="step = $event.detail.to"
    >
        <WizardStep value="details" label="Details" summary="Website redesign · Due 12 March">
            Name the project and set a due date.
        </WizardStep>
        <WizardStep value="team" label="Team" summary="4 people · 1 owner">
            Choose who works on the project.
        </WizardStep>
        <WizardStep value="review" label="Review" next-label="Create Project">
            Check everything before creating the project.
        </WizardStep>
    </Wizard>
</template>
