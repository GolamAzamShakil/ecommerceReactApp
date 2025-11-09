import React from 'react'
import { UserForm } from '../forms/UserForm'

const signinForm = () => {
  const handleSubmit = async () => {}
  const handleSuccess = () => {}

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <UserForm
        onSubmit={handleSubmit}
        onSuccess={handleSuccess}
        submitText="Sign in"
        roleFieldVisible={false}
      />
    </div>
  )
}

export default signinForm