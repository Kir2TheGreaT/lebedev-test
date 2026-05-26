<template>
  <div class="field">
    <label :for="field.model">
      {{ field.label }}
    </label>

    <select
      :id="field.model"
      :value="modelValue"
      :aria-invalid="!!error"
      @change="handleChange"
    >
      <option disabled value="">Выберите вариант</option>

      <option
        v-for="option in normalizedOptions"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>

    <p v-if="error">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

import type { SelectField } from "@/types/form";

interface Props {
  field: SelectField;
  modelValue: string;
  error?: string | null;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
}>();

const normalizedOptions = computed(() =>
  props.field.options.map(
    (option: string | { label: string; value: string }) =>
      typeof option === "string"
        ? {
            label: option,
            value: option,
          }
        : option,
  ),
);

function handleChange(event: Event) {
  const target = event.target as HTMLSelectElement;

  emit("update:modelValue", target.value);
}
</script>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 8px;

  position: relative;
}

.field label {
  display: flex;
  align-items: center;
  gap: 4px;

  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;

  color: var(--text-dim);

  transition: color 180ms ease;
}

.field:focus-within label {
  color: var(--accent);
}

.field select {
  width: 100%;

  padding: 13px 44px 13px 16px;

  border: 1.5px solid var(--border);
  border-radius: var(--radius);

  background: var(--surface-2);
  color: var(--text);

  font-size: 14px;
  font-family: var(--font-mono);

  outline: none;
  cursor: pointer;

  appearance: none;

  transition:
    border-color 180ms ease,
    background 180ms ease,
    box-shadow 180ms ease;
}

.field select:focus {
  border-color: var(--accent);
  background: var(--surface);

  box-shadow: 0 0 0 3px var(--accent-dim);
}

.field select[aria-invalid="true"] {
  border-color: var(--error);

  box-shadow: 0 0 0 3px rgba(255, 77, 109, 0.08);
}

.field::after {
  content: "";

  position: absolute;
  right: 16px;
  top: 46px;

  width: 10px;
  height: 10px;

  border-right: 2px solid var(--text-muted);
  border-bottom: 2px solid var(--text-muted);

  transform: rotate(45deg);

  pointer-events: none;
}

.field option {
  background: var(--surface-2);
  color: var(--text);
}

.field p {
  display: flex;
  align-items: center;
  gap: 6px;

  margin: 0;

  font-size: 12px;
  line-height: 1.4;

  color: var(--error);

  animation: fadeUp 180ms ease;
}

.field p::before {
  content: "•";

  font-size: 14px;
  line-height: 1;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
