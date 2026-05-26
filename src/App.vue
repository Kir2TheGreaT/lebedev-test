<template>
  <div class="app-shell">
    <div class="app-layout">
      <section class="card">
        <header class="card-header">
          <div class="chip">Vue 3 · TypeScript</div>
          <h1 class="card-title">FormGenerator</h1>
          <p class="card-subtitle">Динамическая форма на основе JSON-схемы</p>
        </header>

        <FormGenerator
          :schema="formSchema"
          v-model="formData"
          @submit="handleSubmit"
        />
      </section>

      <aside class="preview-col">
        <section class="preview-card">
          <div class="preview-header">
            <div class="preview-dot"></div>
            <span class="preview-title"> v-model live data </span>
          </div>
          <div class="preview-block">
            <pre class="preview-json">{{ formattedData }}</pre>
          </div>
        </section>

        <section class="schema-card">
          <div class="preview-header">
            <div class="preview-dot schema-dot"></div>
            <span class="preview-title"> JSON Schema </span>
          </div>
          <div class="preview-block">
            <pre class="preview-json">{{ formattedSchema }}</pre>
          </div>
        </section>
      </aside>
    </div>

    <transition name="toast-slide">
      <div v-if="submitted" class="toast" role="status" aria-live="polite">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
        >
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        Форма успешно отправлена!
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onBeforeUnmount, toRaw } from "vue";
import FormGenerator from "@/components/FormGenerator.vue";
import { registerFormSchema } from "@/schemas/registerForm";
import type { RegisterFormData, FormData } from "@/types/form";

const formSchema = registerFormSchema;
const formData = ref<RegisterFormData>({
  name: "",
  email: "",
  password: "",
  role: "",
  terms: false,
});

const submitted = ref<boolean>(false);
let toastTimeout: number | null = null;

const formattedData = computed<string>(() =>
  JSON.stringify(toRaw(formData.value), null, 2),
);
const formattedSchema = computed<string>(() =>
  JSON.stringify(formSchema, null, 2),
);

function handleSubmit(data: FormData): void {
  const registrationData = data as unknown as RegisterFormData;
  console.log("Submitted data:", registrationData);

  submitted.value = true;
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    submitted.value = false;
  }, 3500);
}
onBeforeUnmount(() => {
  if (toastTimeout) clearTimeout(toastTimeout);
});
</script>

<style scoped>
.app-shell {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
}
.app-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: start;
}
@media (max-width: 860px) {
  .app-layout {
    grid-template-columns: 1fr;
  }
}
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 36px;
  position: relative;
  overflow: hidden;
}
.card::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 2px;
  background: linear-gradient(90deg, var(--accent) 0%, transparent 70%);
}
.card-header {
  margin-bottom: 32px;
}
.chip {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  margin-bottom: 14px;
  border-radius: 999px;
  background: var(--accent-dim);
  border: 1px solid rgba(255, 77, 109, 0.25);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--accent);
}
.card-title {
  margin-bottom: 6px;
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text);
}
.card-subtitle {
  font-size: 13px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}
.preview-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: sticky;
  top: 24px;
}
.preview-card,
.schema-card {
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}
.preview-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  background: var(--surface-2);
}
.preview-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--success);
}
.schema-dot {
  background: #6366f1;
}
.preview-title {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-dim);
}
.preview-block {
  padding: 16px;
  max-height: 280px;
  overflow-y: auto;
}
.preview-json {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.7;
  color: var(--text-dim);
}
.toast {
  position: fixed;
  right: 32px;
  bottom: 32px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  border-radius: 10px;
  background: var(--success);
  color: #0d0d0f;
  font-size: 14px;
  font-weight: 700;
  box-shadow: 0 12px 32px rgba(57, 217, 138, 0.25);
  z-index: 100;
}
.toast svg {
  width: 18px;
  height: 18px;
}
.toast-slide-enter-active,
.toast-slide-leave-active {
  transition:
    opacity 250ms ease,
    transform 250ms ease;
}
.toast-slide-enter-from,
.toast-slide-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
