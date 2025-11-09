/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import type { z } from 'zod'
import { formContext, useAppForm } from './form-provider'
import { createZodFormValidator } from '@/lib/validation/UserFormValidation'
import { type FormApi } from '@tanstack/react-form';

export interface FormProps<TFormData> {
  onSubmit: (values: TFormData, form: FormApi<TFormData, any, any, any, any, any, any, any, any, any, any, any>) => void | Promise<void>;
  children: React.ReactNode;
  defaultValues?: Partial<TFormData>;
  validationSchema?: z.ZodType<TFormData>;
  resetOnSubmit?: boolean;
  className?: string;
}

// Form Wrapper Component
export function Form<TFormData = any>({
  onSubmit,
  children,
  defaultValues,
  validationSchema,
  resetOnSubmit = false,
  className = '',
}: FormProps<TFormData>) {
  const form = useAppForm({
    defaultValues: defaultValues as any,
    validators: validationSchema
      ? createZodFormValidator(validationSchema)
      : undefined,
    onSubmit: async ({ value, formApi }) => {
      await onSubmit(value, formApi);
      if (resetOnSubmit) {
        formApi.reset();
      }
    },
  });

  return (
    <formContext.Provider value={form}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className={className}
      >
        {children}
      </form>
    </formContext.Provider>
  );
}

// Type-safe Form with inferred types
export function TypedForm<TFormData extends Record<string, any>>(
  props: FormProps<TFormData>
) {
  return Form<TFormData>(props);
}