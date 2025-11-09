/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Loader2 } from "lucide-react"
import { Button } from "../button"
import { useFormContext } from "./form-provider"


// SubmitButton Component
interface SubmitButtonProps {
  children?: React.ReactNode
  className?: string
  disabled?: boolean
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

export const SubmitButton: React.FC<SubmitButtonProps> = ({
  children = 'Submit',
  className,
  disabled,
  variant = 'default',
  size = 'default',
}) => {
  const form = useFormContext()
  
  return (
    <Button
      type="submit"
      className={className}
      disabled={disabled || form.state.isSubmitting}
      variant={variant}
      size={size}
    >
      {form.state.isSubmitting ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Submitting...
        </>
      ) : (
        children
      )}
    </Button>
  )
}

interface SubscribeProps<TFormData = any> {
  selector?: (state: any) => any
  children: (state: any) => React.ReactNode
}

export const Subscribe = <TFormData = any>({ 
  selector, 
  children 
}: SubscribeProps<TFormData>) => {
  const form = useFormContext()
  
  return (
    <form.Subscribe selector={selector}>
      {children}
    </form.Subscribe>
  )
}

export const FormError: React.FC<{ className?: string }> = ({ className }) => {
  const form = useFormContext()
  
  return (
    <form.Subscribe
      selector={(state) => ({
        errors: state.errors,
      })}
    >
      {(state) => 
        state.errors && state.errors.length > 0 && (
          <div className={`text-sm font-medium text-destructive mt-2 ${className || ''}`}>
            {state.errors.join(', ')}
          </div>
        )
      }
    </form.Subscribe>
  )
}

export const FormStatus: React.FC<{ className?: string }> = ({ className }) => {
  const form = useFormContext()
  
  return (
    <form.Subscribe
      selector={(state) => ({
        isSubmitting: state.isSubmitting,
        isSubmitted: state.isSubmitted,
        isValid: state.isValid,
      })}
    >
      {(state) => (
        <div className={`text-sm text-muted-foreground mt-2 ${className || ''}`}>
          {state.isSubmitting && 'Submitting...'}
          {state.isSubmitted && state.isValid && 'Form submitted successfully!'}
        </div>
      )}
    </form.Subscribe>
  )
}