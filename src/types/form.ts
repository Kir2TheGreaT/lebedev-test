export type FieldType = "text" | "email" | "password" | "select" | "checkbox";

export interface BaseField {
  type: FieldType;
  label: string;
  model: string;
  required?: boolean;
  placeholder?: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  role: string;
  terms: boolean;
}

export interface InputField extends BaseField {
  type: "text" | "email" | "password";
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  patternMessage?: string;
}

export interface SelectField extends BaseField {
  type: "select";
  options: Array<string | { label: string; value: string }>;
}

export interface CheckboxField extends BaseField {
  type: "checkbox";
}

export type FormField = InputField | SelectField | CheckboxField;

export interface FormSchema {
  fields: FormField[];
}

export type FormData = Record<string, unknown>;
