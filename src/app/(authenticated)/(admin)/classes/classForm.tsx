'use client'

import type {FunctionComponent} from 'react'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import type {Class} from '@/generated/prisma/client'
import {createClassAction, updateClassAction} from '@/serverFunctions/classes'
import {createClassSchema, classSchema} from '@/schemas/classSchemas'
import FormTextarea from '@/components/custom/formTextArea'

interface ClassFormProps {
  cls?: Class | null
  onComplete: () => void
}

const ClassForm: FunctionComponent<ClassFormProps> = ({cls, onComplete}) => {
  const [form, createOrUpdateClass] = useZodValidatedForm(
    cls?.id ? classSchema : createClassSchema,
    cls?.id ? updateClassAction : createClassAction,
  )

  return (
      <Form hookForm={form} className="space-y-4" action={createOrUpdateClass} id={cls?.id} onComplete={onComplete} >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <FormInput name="name" label="Name" defaultValue={cls?.name} placeholder="Name" />
          </div>
          <div className="space-y-2">
            <FormInput name="subclassChoiceLevel" label="Subclass choice level" type="number" defaultValue={cls?.subclassChoiceLevel} min={1} max={3} step={1} />
          </div>
        </div>
        <div className="space-y-2">
          <FormTextarea
            name="description"
            label="Description"
            defaultValue={cls?.description}
            placeholder="Describe this class"
            rows={4}
          />
        </div>
        <div className="space-y-2">
          <FormTextarea
            name="customText"
            label="Custom Text"
            defaultValue={cls?.customText}
            placeholder="Write a custom notification text which include the tags; [name], [date]"
            rows={2}
          />
        </div>


        <SubmitButtonWithLoading
          loadingText={cls ? 'Updating class' : 'Creating class'}
          text={cls ? 'Update' : 'Create'}
        />
      </Form>
  )
}

export default ClassForm
