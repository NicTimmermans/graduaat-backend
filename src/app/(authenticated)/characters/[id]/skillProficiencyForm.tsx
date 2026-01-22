'use client'

import type {FunctionComponent} from 'react'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import type {Skill, SkillProficiency} from '@/generated/prisma/client'
import {createSkillProficiencyAction, updateSkillProficiencyAction} from '@/serverFunctions/skillProficiencies'
import {createSkillProficiencySchema, updateSkillProficiencySchema} from '@/schemas/skillProficiencySchemas'

interface SkillProficiencyFormProps {
  skillProficiency?: SkillProficiency | undefined
  skill: Skill | undefined
  characterId: string
  onComplete: () => void
}

const SkillProficiencyForm: FunctionComponent<SkillProficiencyFormProps> = ({skillProficiency, skill, characterId, onComplete}) => {
  const [form, createOrUpdateSkillProficiency] = useZodValidatedForm(
    skillProficiency ? updateSkillProficiencySchema : createSkillProficiencySchema,
    skillProficiency ? updateSkillProficiencyAction : createSkillProficiencyAction,
  )

  return (
      <Form hookForm={form} className="space-y-4" action={createOrUpdateSkillProficiency} id={skillProficiency?.id} onComplete={onComplete} >
        <h2 className="text-xl font-semibold">{skill?.name}</h2>
        <FormInput name="skillId" hidden={true} value={skill?.id} />
        <FormInput name="characterId" hidden={true} value={characterId} />
        <div className="space-x-2">
          <FormInput name="isExpertise" label="Expertise" type="checkbox" defaultChecked={skillProficiency?.isExpertise} />
        </div>


        <SubmitButtonWithLoading
          loadingText={skillProficiency ? 'Updating Skill Proficiency' : 'Creating Skill Proficiency'}
          text={skillProficiency ? 'Update' : 'Create'}
        />
      </Form>
  )
}

export default SkillProficiencyForm
