<template>
  <div class="field">
    <label :for="field.model">
      {{ field.label }}
    </label>

    <input
      :id="field.model"
      :type="field.type"
      :value="modelValue"
      :placeholder="field.placeholder"
      :aria-invalid="!!error"
      @input="handleInput"
    />

    <p v-if="error">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { InputField } from "@/types/form";

interface Props {
  field: InputField;
  modelValue: string;
  error?: string | null;
}

defineProps<Props>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
}>();

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement;

  emit("update:modelValue", target.value);
}
</script>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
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

.field input {
  width: 100%;

  padding: 13px 16px;

  border: 1.5px solid var(--border);
  border-radius: var(--radius);

  background: var(--surface-2);
  color: var(--text);

  font-size: 14px;
  font-family: var(--font-mono);

  outline: none;

  transition:
    border-color 180ms ease,
    background 180ms ease,
    box-shadow 180ms ease;
}

.field input::placeholder {
  color: var(--text-muted);
}

.field input:focus {
  border-color: var(--accent);
  background: var(--surface);

  box-shadow: 0 0 0 3px var(--accent-dim);
}

.field input[aria-invalid="true"] {
  border-color: var(--error);

  box-shadow: 0 0 0 3px rgba(255, 77, 109, 0.08);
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
