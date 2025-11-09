import { createFormHook, createFormHookContexts } from "@tanstack/react-form"
import { FormError, FormStatus, SubmitButton, Subscribe } from "./form-buttons"
import { FormCheckbox, FormInput, FormMultiSelect, FormPasswordInput } from "./form-fields"


export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts()

export const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    FormInput,
    FormPasswordInput,
    FormCheckbox,
    FormMultiSelect
  },
  formComponents: {
    SubmitButton,
    Subscribe,
    FormError,
    FormStatus,
  },
})