'use client'

import type {FunctionComponent} from 'react'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import type {Skill} from '@/generated/prisma/client'
import {Ability} from '@/generated/prisma/enums'
import {createSkillAction, updateSkillAction} from '@/serverFunctions/skills'
import {createSkillSchema, skillSchema} from '@/schemas/skillSchemas'
import FormSelect from '@/components/custom/formSelect'
import {prismaEnumToArray} from '@/lib/prismaEnumToArray'

interface SkillFormProps {
  skill?: Skill | null
  onComplete: () => void
}

const SkillForm: FunctionComponent<SkillFormProps> = ({skill, onComplete}) => {
  const [form, createOrUpdateSkill] = useZodValidatedForm(
    skill?.id ? skillSchema : createSkillSchema,
    skill?.id ? updateSkillAction : createSkillAction,
  )
  return (
      <Form hookForm={form} className="space-y-4" action={createOrUpdateSkill} id={skill?.id} onComplete={onComplete} >
        <div className="space-y-2">
          <FormInput name="name" label="Name" defaultValue={skill?.name} placeholder="Name" />

        </div>
        <div className="space-y-2">
          <FormSelect name="ability" label="Ability" options={prismaEnumToArray(Ability)} placeholder="Select an Ability" defaultValue={skill?.ability as string} />
        </div>

        <SubmitButtonWithLoading
          loadingText={skill ? 'Updating skill' : 'Creating skill'}
          text={skill ? 'Update' : 'Create'}
        />
      </Form>
  )
}

export default SkillForm
