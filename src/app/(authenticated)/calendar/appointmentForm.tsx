'use client'

import type {FunctionComponent} from 'react'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'
import Form from '@/components/custom/form'
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import type {Character, Appointment} from '@/generated/prisma/client'
import {createAppointmentAction, updateAppointmentAction} from '@/serverFunctions/appointments'
import {createAppointmentSchema, appointmentSchema} from '@/schemas/appointmentSchemas'
import FormSelect from '@/components/custom/formSelect'
import FormInput from '@/components/custom/formInput'
import FormTextarea from '@/components/custom/formTextArea'
import DateTimePicker from '@/components/custom/formDateTimePicker'

interface AppointmentFormProps {
  appointment?: Appointment | null
  characters: Character[]
  onComplete: () => void
}

const AppointmentForm: FunctionComponent<AppointmentFormProps> = ({appointment, characters, onComplete}) => {
  const [form, createOrUpdateAppointment] = useZodValidatedForm(
    appointment?.id ? appointmentSchema : createAppointmentSchema,
    appointment?.id ? updateAppointmentAction : createAppointmentAction,
  )
  const selectOptions: (Character | null)[] = [
    null,
    ...characters
  ]

  return (
      <Form hookForm={form} className="space-y-4" action={createOrUpdateAppointment} id={appointment?.id} onComplete={onComplete} >
        <div className="grid grid-cols-3 gap-4">
          <FormInput name="title" label="Title" defaultValue={appointment?.title} placeholder="Name" />

        </div>
        <div className="flex flex-col gap-2">
          <FormTextarea
            name="description"
            label="Description"
            defaultValue={appointment?.description}
            placeholder="Describe this race"
            rows={4}
          />
        </div>

        <div className="space-y-2">
          <DateTimePicker name="date" label="Date" placeholder="Select a date" defaultValue={appointment?.date}/>
        </div>

        <div className="space-y-2">
          <FormSelect
            name="characterId"
            options={selectOptions}
            placeholder="Select a character"
            label="Character"
            labelExtractor={(c: Character | null) => c ? c.name : 'None'}
            valueExtractor={(c: Character | null) => c ? c.id : 'None'}
            defaultValue={appointment?.characterId?? 'None'}
          />
        </div>


        <SubmitButtonWithLoading
          loadingText={appointment ? 'Updating appointment' : 'Creating appointment'}
          text={appointment ? 'Update' : 'Create'}
        />
      </Form>
  )
}

export default AppointmentForm
