import React from 'react'
import { UserForm } from '../forms/UserForm'

const signupForm = () => {
  const handleSubmit = async () => {}
  const handleSuccess = () => {}

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <UserForm
        onSubmit={handleSubmit}
        onSuccess={handleSuccess}
        submitText={"Sign up"}
        roleFieldVisible={false}
        showGuestOption={true}
      />
    </div>
  )
}

export default signupForm