'use client'

import type {FunctionComponent} from 'react'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import {Role} from '@/generated/prisma/enums'
import {createUserWithRoleSchema} from '@/schemas/userSchemas'
import {createUserAction} from '@/serverFunctions/users'
import {prismaEnumToArray} from '@/lib/prismaEnumToArray'
import FormSelect from '@/components/custom/formSelect'

interface UserFormProps {
  onComplete?: () => void
}

const AccountCreateForm: FunctionComponent<UserFormProps> = ({onComplete}) => {
  const [form, CreateAction, actionResult] = useZodValidatedForm(
    createUserWithRoleSchema,
    createUserAction,
  )

  return (
    <Form hookForm={form} action={CreateAction} onComplete={onComplete}>
      <FormInput name="email" label="Email address" defaultValue={actionResult?.submittedData?.email ?? ''} />

      <FormInput name="username" label="Username" defaultValue={actionResult?.submittedData?.username ?? ''} />

      <FormInput name="password" label="Password" type="password" defaultValue={actionResult?.submittedData?.password ?? ''} />

      <FormInput name="passwordConfirmation" label="Confirm your password" type="password" defaultValue={actionResult?.submittedData?.passwordConfirmation ?? ''} />

      <FormSelect
        name="role"
        label="Role"
        options={prismaEnumToArray(Role)}
      />

      <SubmitButtonWithLoading
        loadingText="Creating account"
        text="Create"
      />
    </Form>
  )
}

export default AccountCreateForm
