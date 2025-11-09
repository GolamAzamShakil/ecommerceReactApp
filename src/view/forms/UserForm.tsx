import { FormError, FormStatus, SubmitButton } from "@/components/ui/Form/form-buttons";
import { FormCheckbox, FormInput, FormMultiSelect, FormPasswordInput } from "@/components/ui/Form/form-fields";
import { Form } from "@/components/ui/Form/index";
import { advancedPasswordValidator, combineValidators, emailValidator, minLengthValidator, requiredValidator, roleOptions, rolesValidator, userSchema } from "@/lib/validation/UserFormValidation";
import type { UserFormData } from "@/types/FormType";
import type { AllowedRole } from "@/types/UserType";
import { useState } from "react";


interface UserFormProps {
  initialValues?: Partial<UserFormData>;
  onSubmit: (values: UserFormData) => Promise<void>;
  onSuccess?: (user: UserFormData) => void;
  submitText?: string;
  roleFieldVisible?: boolean;
  showGuestOption?: boolean
}

export const UserForm: React.FC<UserFormProps> = ({
  initialValues,
  onSubmit,
  onSuccess,
  submitText = 'User Form',
  roleFieldVisible = false,
  showGuestOption = false
}) => {
  const [submitMessage, setSubmitMessage] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [isGuestMode, setIsGuestMode] = useState(false);

  const handleSubmit = async (values: UserFormData) => {
    try {
      setSubmitMessage(null);
      console.log(values);

      const submitValues = isGuestMode ? {
        ...values,
        userId: `guest_${Date.now()}`,
        userName: 'Guest User',
        userEmail: `guest_${Date.now()}@temp.com`,
        userPassword: `Guest@${Date.now()}`,
        roles: ['guest'] as AllowedRole[],
        isMfaEnabled: false,
      } : values;

      await onSubmit(submitValues);
      //await onSubmit(values);
      
      setSubmitMessage({
        type: 'success',
        message: isGuestMode 
          ? 'Guest account created successfully!' 
          : `User "${values.userName}" created successfully!`,
      });

      if (onSuccess) {
        onSuccess(values as UserFormData);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitMessage({
        type: 'error',
        message: error instanceof Error ? error.message : 'An error occurred. Please try again.',
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        User Information
      </h2>

      <Form<UserFormData>
        onSubmit={handleSubmit}
        defaultValues={{
          userId: "",
          userName: "",
          userEmail: "",
          userPassword: "",
          isMfaEnabled: false,
          roles: roleFieldVisible ? [] : ["user"],
          ...initialValues,
        }}
        validationSchema={!isGuestMode ? userSchema : undefined}
        resetOnSubmit={true}
        className="space-y-6"
      >
        {showGuestOption && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="guestMode"
                checked={isGuestMode}
                onChange={(e) => setIsGuestMode(e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
              />
              <label
                htmlFor="guestMode"
                className="text-sm font-medium text-blue-900 cursor-pointer"
              >
                Sign up as guest
              </label>
            </div>
            {isGuestMode && (
              <p className="mt-2 text-xs text-blue-700">
                Guest accounts are created instantly with limited access and temporary credentials.
              </p>
            )}
          </div>
        )}
        
        <div
          className={`space-y-6 transition-all duration-300 ${
            isGuestMode ? "blur-sm pointer-events-none select-none" : ""
          }`}
        >
          <FormInput
            name="userId"
            label="User ID"
            placeholder="Enter unique user ID (e.g., user_123)"
            description="A unique identifier for this user"
            required
            validator={!isGuestMode ? requiredValidator : undefined}
          />

          <FormInput
            name="userName"
            label="Username"
            placeholder="Enter username"
            description="Display name for the user (minimum 2 characters)"
            required
            validator={!isGuestMode ? combineValidators(
              requiredValidator,
              minLengthValidator(2)
            ) : undefined}
          />

          <FormInput
            name="userEmail"
            label="Email Address"
            placeholder="user@example.com"
            description="User's email address for notifications and login"
            required
            validator={!isGuestMode ? emailValidator : undefined}
          />

          <FormPasswordInput
            name="userPassword"
            label="Password"
            placeholder="Enter secure password"
            description="Must be at least 8 characters with uppercase, lowercase, number, and special character"
            required
            validator={!isGuestMode ? advancedPasswordValidator : undefined}
          />

          <FormCheckbox
            name="isMfaEnabled"
            label="Enable Multi-Factor Authentication"
            description="Require additional verification code when signing in for enhanced security"
            disabled={isGuestMode}
          />

          {roleFieldVisible && (
            <FormMultiSelect
              name="roles"
              label="User Roles"
              description="Select one or more roles to assign to this user"
              options={roleOptions}
              required
              validator={!isGuestMode ? rolesValidator : undefined}
            />
          )}

          <div className="pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center gap-4">
              <FormError className="flex-1" />
              <SubmitButton
                variant="default"
                size="default"
                className="min-w-[140px]"
              >
                {isGuestMode ? 'Continue as Guest' : submitText}
              </SubmitButton>
            </div>

            <FormStatus className="mt-2" />
          </div>
        </div>
      </Form>

      {submitMessage && (
        <div
          className={`mt-6 p-4 rounded-md border ${
            submitMessage.type === "success"
              ? "bg-green-50 text-green-800 border-green-200"
              : "bg-red-50 text-red-800 border-red-200"
          }`}
        >
          <div className="flex items-start">
            <div className="flex-shrink-0">
              {submitMessage.type === "success" ? (
                <svg
                  className="h-5 w-5 text-green-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5 text-red-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">{submitMessage.message}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};