import type { FormFieldProps, SelectOption } from "@/types/FormType";
import { FormBase } from "./form-base";
import { useFieldContext, useFormContext } from "./form-provider";
import { Input } from "../input";
import { useState } from "react";
import { Button } from "../button";
import { Eye, EyeOff } from "lucide-react";
import { Checkbox } from "../checkbox";
import { cn } from "@/lib/utils";
import { Label } from "../label";
//import { fieldLevelValidator, userSchema } from "@/lib/validation/UserFormValidation";

//const formFieldValidator = fieldLevelValidator(userSchema);
// fiel components

export const FormInput: React.FC<FormFieldProps> = ({
  name,
  label,
  description,
  horizontal = false,
  controlFirst = false,
  required = false,
  disabled = false,
  placeholder,
  validator,
  className = '',
}) => {
  /* const field = useField({
    name,
    defaultValue: '',
  }); */
  const field = useFieldContext();
  const form = useFormContext();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    field.handleChange(value);

    if (validator) {
      const error = validator(value);
      form.setFieldMeta(name as never, (prev) => ({
        ...prev,
        errors: error ? [error] : [],
      }));
    }
  };

  const handleBlur = () => {
    field.handleBlur();

    if (validator) {
      const error = validator(field.state.value);
      form.setFieldMeta(name as never, (prev) => ({
        ...prev,
        errors: error ? [error] : [],
      }));
    }
  };

  const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;  // !!field.state.meta.errors.length
  const errorMessage = field.state.meta.errors[0]?.toString();

  return (
    <FormBase
      fieldName={name}
      label={label}
      description={description}
      horizontal={horizontal}
      controlFirst={controlFirst}
      isInvalid={hasError}
      errorMessage={errorMessage}
      required={required}
    >
      <Input
        id={name}
        name={name}
        value={field.state.value as string ?? ''}       //{typeof field.state.value === 'string' ? field.state.value : ''}
        onChange={(e) => handleChange(e)}
        onBlur={handleBlur}
        disabled={disabled}
        placeholder={placeholder}
        className={cn(
          hasError && "border-destructive focus:border-destructive",
          className
        )}
        aria-required={required}
        aria-invalid={hasError}
        aria-describedby={
          description
            ? `${name}-description`
            : field.state.meta.errors.length
            ? `${name}-error`
            : undefined
        }
      />
    </FormBase>
  );
};



export const FormPasswordInput: React.FC<FormFieldProps> = ({
  name,
  label,
  description,
  horizontal = false,
  controlFirst = false,
  required = false,
  disabled = false,
  placeholder,
  validator,
  className = '',
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const field = useFieldContext();
  const form = useFormContext();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    field.handleChange(value);

    if (validator) {
      const error = validator(value);
      form.setFieldMeta(name as never, (prev) => ({
        ...prev,
        errors: error ? [error] : [],
      }));
    }
  };

  const handleBlur = () => {
    field.handleBlur();

    if (validator) {
      const error = validator(field.state.value);
      form.setFieldMeta(name as never, (prev) => ({
        ...prev,
        errors: error ? [error] : [],
      }));
    }
  };

  const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
  const errorMessage = field.state.meta.errors[0]?.toString();

  return (
    <FormBase
      fieldName={name}
      label={label}
      description={description}
      horizontal={horizontal}
      controlFirst={controlFirst}
      isInvalid={hasError}
      errorMessage={errorMessage}
      required={required}
    >
      <div className="relative">
        <Input
          id={name}
          name={name}
          type={showPassword ? 'text' : 'password'}
          value={field.state.value as string ?? ''}
          onChange={(e) => handleChange(e)}
          onBlur={handleBlur}
          disabled={disabled}
          placeholder={placeholder}
          className={cn(
            "pr-10",
            hasError && "border-destructive focus:border-destructive",
            className
          )}
          aria-required={required}
          aria-invalid={hasError}
          aria-describedby={
            description
              ? `${name}-description`
              : field.state.meta.errors.length
              ? `${name}-error`
              : undefined
          }
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </Button>
      </div>
    </FormBase>
  );
};



export const FormCheckbox: React.FC<FormFieldProps> = ({
  name,
  label,
  description,
  horizontal = false,
  controlFirst = false,
  required = false,
  disabled = false,
  validator,
  className = '',
}) => {
  const field = useFieldContext();
  const form = useFormContext();

  /* const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    field.handleChange(value);

    if (validator) {
      const error = validator(value);
      form.setFieldMeta(name as never, (prev) => ({
        ...prev,
        errors: error ? [error] : [],
      }));
    }
  }; */

  const handleBlur = () => {
    field.handleBlur();

    if (validator) {
      const error = validator(field.state.value);
      form.setFieldMeta(name as never, (prev) => ({
        ...prev,
        errors: error ? [error] : [],
      }));
    }
  };

  const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
  const errorMessage = field.state.meta.errors[0]?.toString();

  return (
    <FormBase
      fieldName={name}
      label={label}
      description={description}
      horizontal={horizontal}
      controlFirst={controlFirst}
      isInvalid={hasError}
      errorMessage={errorMessage}
      required={required}
    >
      <div className="flex items-center space-x-2">
        <Checkbox
          id={name}
          name={name}
          checked={!!field.state.value}
          onCheckedChange={(checked) => field.handleChange(checked)}
          onBlur={handleBlur}
          disabled={disabled}
          className={cn(
            hasError && "border-destructive focus:border-destructive",
            className
          )}
          aria-required={required}
          aria-invalid={hasError}
          aria-describedby={
            description
              ? `${name}-description`
              : field.state.meta.errors.length
              ? `${name}-error`
              : undefined
          }
        />
        {/* {label && !horizontal && (
          <Label htmlFor={name} className="text-sm font-medium">
            {label}
          </Label>
        )} */}
      </div>
    </FormBase>
  );
};

interface FormMultiSelectProps extends FormFieldProps {
  options: SelectOption[];
}



export const FormMultiSelect: React.FC<FormMultiSelectProps> = ({
  name,
  label,
  description,
  options,
  horizontal = false,
  controlFirst = false,
  required = false,
  disabled = false,
  validator,
  className = '',
}) => {
  const field = useFieldContext();
  const form = useFormContext();

  const handleBlur = () => {
    field.handleBlur();

    if (validator) {
      const error = validator(field.state.value);
      form.setFieldMeta(name as never, (prev) => ({
        ...prev,
        errors: error ? [error] : [],
      }));
    }
  };

  const handleToggle = (value: string) => {
    const currentValues = field.state.value as string[] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value];
    field.handleChange(newValues);

    if (validator) {
      const error = validator(newValues);
      form.setFieldMeta(name as never, (prev) => ({
        ...prev,
        errors: error ? [error] : [],
      }));
    }
  };

  const hasError = field.state.meta.isTouched && field.state.meta.errors.length > 0;
  const errorMessage = field.state.meta.errors[0]?.toString();

  return (
    <FormBase
      fieldName={name}
      label={label}
      description={description}
      horizontal={horizontal}
      controlFirst={controlFirst}
      isInvalid={hasError}
      errorMessage={errorMessage}
      required={required}
    >
      <div className={cn("space-y-2", className)}>
        {options.map((option) => (
          <div key={option.value} className="flex items-center space-x-2">
            <Checkbox
              id={`${name}-${option.value}`}
              checked={(field.state.value as string[] || []).includes(option.value as string)}
              onCheckedChange={() => handleToggle(option.value as string)}
              onBlur={handleBlur}
              disabled={disabled || option.disabled}
              aria-required={required}
              aria-invalid={hasError}
            />
            <Label 
              htmlFor={`${name}-${option.value}`} 
              className={cn(
                "text-sm font-normal cursor-pointer",
                option.disabled && "opacity-50 cursor-not-allowed",
                className
              )}
            >
              {option.label}
            </Label>
          </div>
        ))}
      </div>
    </FormBase>
  );
};

/* // Sample validation methods to use with validator property of every form field
const emailValidator = (value: string) =>
  !value ? 'Email is required' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ? 'Invalid email format'
    : undefined;

const passwordValidator = (value: string) =>
  !value ? 'Password is required' : value.length < 6
    ? 'Password must be at least 6 characters'
    : undefined; */