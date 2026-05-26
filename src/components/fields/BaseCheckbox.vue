<template>
  <div class="checkbox-wrapper">
    <label class="checkbox">
      <input type="checkbox" :checked="modelValue" @change="handleChange" />

      <span class="checkbox-label-text">
        {{ field.label }}
      </span>
    </label>

    <p v-if="error" class="error-message">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { CheckboxField } from "@/types/form";

interface Props {
  field: CheckboxField;
  modelValue: boolean;
  error?: string | null;
}

defineProps<Props>();

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
}>();

function handleChange(event: Event) {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", target.checked);
}
</script>

<style scoped>
.checkbox-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.checkbox {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
  user-select: none;
}

.checkbox input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.checkbox-label-text {
  display: flex;
  align-items: flex-start;
  font-size: 14px;
  line-height: 1.5;
  color: var(--text-dim);
  position: relative;
}

.checkbox-label-text::before {
  content: "";
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-right: 12px;
  border-radius: 4px;
  border: 1.5px solid var(--border);
  background: var(--surface-2);
  transition: all 180ms ease;
}

.checkbox-label-text::after {
  content: "";
  position: absolute;
  left: 7px;
  top: 6px;
  width: 5px;
  height: 10px;
  border-right: 2px solid white;
  border-bottom: 2px solid white;
  transform: rotate(45deg) scale(0);
  transition: transform 180ms ease;
}

.checkbox input:checked + .checkbox-label-text::before {
  background: var(--accent);
  border-color: var(--accent);
}

.checkbox input:checked + .checkbox-label-text::after {
  transform: rotate(45deg) scale(1);
}

.checkbox input:focus-visible + .checkbox-label-text::before {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-dim);
}

.error-message {
  margin: 0;
  padding-left: 32px;
  font-size: 12px;
  line-height: 1.4;
  color: var(--error);
}
</style>
