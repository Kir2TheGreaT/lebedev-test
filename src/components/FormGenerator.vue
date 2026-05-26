<template>
  <form @submit.prevent="handleSubmit">
    <component
      v-for="field in schema.fields"
      :key="field.model"
      :is="getComponent(field.type)"
      :field="field as any"
      :model-value="modelValue[field.model] as any"
      :error="errors[field.model]"
      @update:modelValue="updateField(field.model, $event)"
    />
    <button type="submit">Submit</button>
  </form>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import BaseInput from "./fields/BaseInput.vue";
import BaseSelect from "./fields/BaseSelect.vue";
import BaseCheckbox from "./fields/BaseCheckbox.vue";
import type { FormSchema, FormData, FieldType, FormField } from "@/types/form";
import { useValidation } from "@/composables/useValidation";

const props = defineProps<{ schema: FormSchema; modelValue: FormData }>();
const emit = defineEmits<{
  (e: "update:modelValue", value: FormData): void;
  (e: "submit", value: FormData): void;
}>();

const errors = reactive<Record<string, string | null>>({});
const { validateField } = useValidation();

function getComponent(type: FieldType) {
  switch (type) {
    case "text":
    case "email":
    case "password":
      return BaseInput;
    case "select":
      return BaseSelect;
    case "checkbox":
      return BaseCheckbox;
    default:
      return BaseInput;
  }
}

function updateField(fieldName: string, value: unknown) {
  const updatedData = { ...props.modelValue, [fieldName]: value };
  emit("update:modelValue", updatedData);
  const fieldSchema = props.schema.fields.find(
    (f: FormField) => f.model === fieldName,
  );
  if (fieldSchema) errors[fieldName] = validateField(fieldSchema, value);
}

function handleSubmit() {
  let isValid = true;
  for (const field of props.schema.fields) {
    const error = validateField(field, props.modelValue[field.model]);
    errors[field.model] = error;
    if (error) isValid = false;
  }
  if (isValid) emit("submit", props.modelValue);
}
</script>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
button[type="submit"] {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  position: relative;
  overflow: hidden;
  padding: 14px 24px;
  border: none;
  border-radius: var(--radius);
  background: var(--accent);
  color: white;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    transform 180ms ease,
    box-shadow 180ms ease,
    opacity 180ms ease;
}
button[type="submit"]:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 28px rgba(255, 77, 109, 0.32);
}
</style>
