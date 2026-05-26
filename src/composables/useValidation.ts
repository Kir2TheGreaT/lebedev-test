import type { FormField } from "@/types/form";

export function useValidation() {
  function validateField(field: FormField, value: unknown): string | null {
    if (field.required) {
      if (field.type === "checkbox" && !value) {
        return "Обязательное поле";
      }

      if (value === null || value === undefined || value === "") {
        return "Обязательное поле";
      }
    }

    if (!value) return null;

    if (
      "minLength" in field &&
      field.minLength &&
      typeof value === "string" &&
      value.length < field.minLength
    ) {
      return `Минимум ${field.minLength} символов`;
    }

    if (
      "maxLength" in field &&
      field.maxLength &&
      typeof value === "string" &&
      value.length > field.maxLength
    ) {
      return `Максимум ${field.maxLength} символов`;
    }

    if ("pattern" in field && field.pattern && typeof value === "string") {
      const re = new RegExp(field.pattern);

      if (!re.test(value)) {
        return field.patternMessage || "Неверный формат";
      }
    }

    if (field.type === "email" && typeof value === "string") {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRe.test(value)) {
        return "Введите корректный email";
      }
    }

    return null;
  }

  return {
    validateField,
  };
}
