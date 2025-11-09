import type { AllowedRole } from "./UserType";

/* eslint-disable @typescript-eslint/no-explicit-any */
export type UserFormData = {
  userId: string;
  userName: string;
  userEmail: string;
  userPassword: string;
  isMfaEnabled?: boolean;
  roles?: AllowedRole[];
};

export type FormControlProps = {
  label?: string;
  description?: string;
  error?: string;
};

export type FormBaseProps = {
  children: React.ReactNode;
  horizontal?: boolean;
  controlFirst?: boolean;
} & FormControlProps;

export type FormFieldProps = {
  name: string;
  label?: string;
  description?: string;
  horizontal?: boolean;
  controlFirst?: boolean;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  validator?: (value: any) => string | undefined;
  className?: string;
};

export type SelectOption = {
  value: string | number;
  label: string;
  disabled?: boolean;
};