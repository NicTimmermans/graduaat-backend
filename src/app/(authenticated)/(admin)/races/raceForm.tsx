'use client'

import type {FunctionComponent} from 'react'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import type {Race} from '@/generated/prisma/client'
import {createRaceAction, updateRaceAction} from '@/serverFunctions/races'
import {createRaceSchema, raceSchema} from '@/schemas/raceSchemas'
import FormTextarea from '@/components/custom/formTextArea'

interface RaceFormProps {
  race?: Race | null
  onComplete: () => void
}

const RaceForm: FunctionComponent<RaceFormProps> = ({race, onComplete}) => {
  const [form, createOrUpdateRace] = useZodValidatedForm(
    race?.id ? raceSchema : createRaceSchema,
    race?.id ? updateRaceAction : createRaceAction,
  )

  return (
      <Form hookForm={form} className="space-y-4" action={createOrUpdateRace} id={race?.id} onComplete={onComplete} >
        <div className="grid grid-cols-3 gap-4">
          <FormInput name="name" label="Name" defaultValue={race?.name} placeholder="Name" />

        </div>
        <div className="flex flex-col gap-2">
          <FormTextarea
            name="description"
            label="Description"
            defaultValue={race?.description}
            placeholder="Describe this race"
            rows={4}
          />
        </div>

        <SubmitButtonWithLoading
          loadingText={race ? 'Updating race' : 'Creating race'}
          text={race ? 'Update' : 'Create'}
        />
      </Form>
  )
}

export default RaceForm
