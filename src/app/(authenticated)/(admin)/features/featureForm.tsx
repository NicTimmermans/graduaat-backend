'use client'

import type {FunctionComponent} from 'react'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import type {Feature} from '@/generated/prisma/client'
import {ActionEconomy} from '@/generated/prisma/enums'
import {createFeatureAction, updateFeatureAction} from '@/serverFunctions/features'
import {createFeatureSchema, featureSchema} from '@/schemas/featureSchemas'
import FormTextarea from '@/components/custom/formTextArea'
import FormSelect from '@/components/custom/formSelect'
import {prismaEnumToArray} from '@/lib/prismaEnumToArray'

interface FeatureFormProps {
  feature?: Feature | null
  onComplete: () => void
}

const FeatureForm: FunctionComponent<FeatureFormProps> = ({feature, onComplete}) => {
  const [form, createOrUpdateFeature] = useZodValidatedForm(
    feature?.id ? featureSchema : createFeatureSchema,
    feature?.id ? updateFeatureAction : createFeatureAction,
  )

  return (
      <Form hookForm={form} className="space-y-4" action={createOrUpdateFeature} id={feature?.id} onComplete={onComplete} >
        <div className="space-y-2">
          <FormInput name="name" label="Name" defaultValue={feature?.name} placeholder="Name" />

        </div>
        <div className="space-y-2">
          <FormTextarea
            name="description"
            label="Description"
            defaultValue={feature?.description}
            placeholder="Describe this feature"
            rows={4}
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-x-2">
            <FormInput name="allowChoiceOption" label="Can be used as choice option" type="checkbox" defaultChecked={feature?.allowChoiceOption} />
          </div>
          <div className="space-y-2">
            <FormSelect
              name="actionEconomy"
              label="Action Economy"
              options={prismaEnumToArray(ActionEconomy)}
              defaultValue={feature?.actionEconomy as string}
            />
          </div>
        </div>


        <SubmitButtonWithLoading
          loadingText={feature ? 'Updating feature' : 'Creating feature'}
          text={feature ? 'Update' : 'Create'}
        />
      </Form>
  )
}

export default FeatureForm
