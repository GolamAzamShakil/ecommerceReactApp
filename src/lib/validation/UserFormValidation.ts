/* eslint-disable @typescript-eslint/no-explicit-any */
//import { allowedRoles } from '@/types/UserType';
import type { UserFormData } from '@/types/FormType';
import { allowedRoles, type AllowedRole } from '@/types/UserType';
import { z, ZodType } from 'zod'

export const userSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  userName: z.string().min(2, 'Username must be at least 2 characters'),
  userEmail: z.email('Invalid email address'),
  userPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  isMfaEnabled: z.boolean().optional(),
  roles: z.array(z.enum(allowedRoles)).optional(),     //min(1, 'At least one role is required'),
}) satisfies z.ZodType<UserFormData>;

export const zodValidate = <T,>(schema: z.ZodType<T>) => {
  return (value: T) => {
    try {
      schema.parse(value);
      return undefined;
    } catch (error) {
      if (error instanceof z.ZodError) {
        //return error.errors[0]?.message || 'Validation error';
        return error.issues[0]?.message || 'Validation error';
      }
      return 'Validation error';
    }
  };
};

export const fieldLevelValidator = <TSchema extends z.ZodObject<any>>(
  schema: TSchema
) => {
  return <K extends keyof z.infer<TSchema>>(fieldName: K) => {
    const shape = (schema as any).shape || (schema as any)._def.shape()
    const fieldSchema = shape?.[fieldName as string] as z.ZodTypeAny | undefined

    if (!fieldSchema) {
      return () => undefined
    }

    return (props: { value: unknown }) => {
      const result = fieldSchema.safeParse(props.value)
      return result.success ? undefined : result.error.issues[0]?.message
    }
  }
}




export const createFieldValidator = <T>(
  validator: (value: T) => string | undefined
) => validator;

export const combineValidators = <T>(
  ...validators: Array<(value: T) => string | undefined>
) => (value: T) => {
  for (const validator of validators) {
    const error = validator(value);
    if (error) return error;
  }
  return undefined;
};

export const requiredValidator = (value: any) =>
  !value ? 'This field is required' : undefined;

export const emailValidator = (value: string) =>
  !value ? 'Email is required' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ? 'Invalid email format'
    : undefined;

export const passwordValidator = (value: string) =>
  !value ? 'Password is required' : value.length < 8
    ? 'Password must be at least 8 characters'
    : undefined;

export const advancedPasswordValidator = (value: string) => {
  if (!value) return 'Password is required';
  if (value.length < 8) return 'Password must be at least 8 characters';
  if (!/[A-Z]/.test(value)) return 'Password must contain at least one uppercase letter';
  if (!/[a-z]/.test(value)) return 'Password must contain at least one lowercase letter';
  if (!/[0-9]/.test(value)) return 'Password must contain at least one number';
  if (!/[^A-Za-z0-9]/.test(value)) return 'Password must contain at least one special character';
  return undefined;
};

export const minLengthValidator = (min: number) => (value: string) =>
  value && value.length < min ? `Must be at least ${min} characters` : undefined;

export const roleOptions: { value: AllowedRole; label: string }[] = allowedRoles.map(
  (role) => ({
    value: role,
    label: role.charAt(0).toUpperCase() + role.slice(1),
  })
);

export const rolesValidator = (value: any) => {
  if (!value || !Array.isArray(value) || value.length === 0) {
    return 'At least one role is required';
  }
  return undefined;
};

export const createZodValidator = <T>(schema: ZodType<T>) => (value: T) => {
  try {
    schema.parse(value);
    return undefined;
  } catch (error) {
    if (error instanceof z.ZodError) {
      return error.issues[0]?.message || 'Validation error';
    }
    return 'Validation error';
  }
};

// Convert Zod schema to TanStack Form validators
export const createZodFormValidator = <TFormData>(
  schema: ZodType<TFormData>
) => {
  return {
    onChange: ({ value }: { value: TFormData }) => {
      try {
        schema.parse(value);
        return undefined;
      } catch (error) {
        if (error instanceof z.ZodError) {
          // Return the first error for form-level validation
          return error.issues[0]?.message || 'Validation error';
        }
        return 'Validation error';
      }
    },
  };
};