'use client'

import type {FunctionComponent} from 'react'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import type {User} from '@/generated/prisma/client'
import {Role} from '@/generated/prisma/enums'
import {updateUserAction} from '@/serverFunctions/users'
import {updateUserSchema} from '@/schemas/userSchemas'
import {prismaEnumToArray} from '@/lib/prismaEnumToArray'
import FormSelect from '@/components/custom/formSelect'

interface UserFormProps {
  user: User | null
  onComplete: () => void
}

const AccountUpdateForm: FunctionComponent<UserFormProps> = ({user, onComplete}) => {
  const [form, UpdateUser] = useZodValidatedForm(
    updateUserSchema,
    updateUserAction,
  )

  return (
      <Form hookForm={form} className="space-y-4" action={UpdateUser} id={user?.id} onComplete={onComplete} >
        <div className="space-y-2">
          <FormInput name="username" label="Username" defaultValue={user?.username} placeholder="Name" />
        </div>

        <div className="space-y-2">
          <FormSelect
            name="role"
            label="Role"
            options={prismaEnumToArray(Role)}
            defaultValue={user?.role as string}
          />
        </div>


        <SubmitButtonWithLoading
          loadingText="Updating account"
          text="Update"
        />
      </Form>
  )
}

export default AccountUpdateForm
