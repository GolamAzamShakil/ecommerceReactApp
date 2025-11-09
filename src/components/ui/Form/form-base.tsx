import type { FormBaseProps } from "@/types/FormType";
import { Label } from "../label";
import { cn } from "@/lib/utils";

type FormBaseWithFieldProps = FormBaseProps & {
  fieldName: string;
  isInvalid: boolean;
  errorMessage?: string;
  required?: boolean;
};

export const FormBase: React.FC<FormBaseWithFieldProps> = ({
  children,
  label,
  description,
  controlFirst = false,
  horizontal = false,
  fieldName,
  isInvalid,
  errorMessage,
  required = false,
}) => {
  // Container classes based on orientation
  const containerClass = horizontal 
    ? 'flex items-start gap-4' 
    : 'space-y-2';

  const labelClass = horizontal 
    ? 'pt-2 min-w-[120px]' 
    : '';

  // Label element with proper htmlFor
  const labelElement = label ? (
    <Label htmlFor={fieldName} className={cn(labelClass, isInvalid && "text-destructive")}>
      {label}
      {required && <span className="text-destructive ml-1">*</span>}
    </Label>
  ) : null;

  // Description element
  const descriptionElement = description && !isInvalid ? (
    <p id={`${fieldName}-description` as string} className="text-sm text-muted-foreground">
      {description}
    </p>
  ) : null;

  // Error element
  const errorElement = errorMessage ? (
    <p 
      id={`${fieldName}-error`} 
      className="text-sm text-destructive"
      role="alert"
    >
      {errorMessage}
    </p>
  ) : null;

  // Control wrapper with description and error
  const controlWrapper = (
    <div className="flex-1 space-y-1">
      {children}
      {descriptionElement}
      {errorElement}
    </div>
  );

  // Label wrapper (for horizontal controlFirst layout)
  const labelWrapper = (
    <div className="space-y-1">
      {labelElement}
      {descriptionElement}
      {errorElement}
    </div>
  );

  return (
    <div 
      className={cn(containerClass, "w-full")}
      data-invalid={isInvalid}
    >
      {controlFirst ? (
        <>
          {controlWrapper}
          {horizontal ? labelElement : labelWrapper}
        </>
      ) : (
        <>
          {horizontal ? labelElement : (
            <div className="space-y-1">
              {labelElement}
            </div>
          )}
          {horizontal ? controlWrapper : (
            <div className="space-y-1">
              {children}
              {descriptionElement}
              {errorElement}
            </div>
          )}
        </>
      )}
    </div>
  );
};