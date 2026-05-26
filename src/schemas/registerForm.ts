import type { FormSchema } from "@/types/form";

export const registerFormSchema: FormSchema = {
  fields: [
    {
      type: "text",
      label: "Имя",
      model: "name",
      required: true,
      placeholder: "Иван Иванов",
      minLength: 2,
    },

    {
      type: "email",
      label: "Email",
      model: "email",
      required: true,
      placeholder: "ivan@example.com",
    },

    {
      type: "password",
      label: "Пароль",
      model: "password",
      required: true,
      minLength: 6,
      placeholder: "••••••••",
    },

    {
      type: "select",
      label: "Роль",
      model: "role",
      required: true,
      options: ["Админ", "Пользователь", "Модератор"],
    },

    {
      type: "checkbox",
      label: "Согласен с условиями использования",
      model: "terms",
      required: true,
    },
  ],
};
