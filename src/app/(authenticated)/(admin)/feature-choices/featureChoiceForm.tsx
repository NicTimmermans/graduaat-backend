'use client'

import type {FunctionComponent} from 'react'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import type {FeatureChoice} from '@/generated/prisma/client'
import {createFeatureChoiceAction, updateFeatureChoiceAction} from '@/serverFunctions/featureChoices'
import {createFeatureChoiceSchema, featureChoiceSchema} from '@/schemas/featureChoiceSchemas'
import FormTextarea from '@/components/custom/formTextArea'

interface FeatureChoiceFormProps {
  featureChoice?: FeatureChoice | null
  onComplete: () => void
}

const FeatureChoiceForm: FunctionComponent<FeatureChoiceFormProps> = ({featureChoice, onComplete}) => {
  const [form, createOrUpdateFeatureChoice] = useZodValidatedForm(
    featureChoice?.id ? featureChoiceSchema : createFeatureChoiceSchema,
    featureChoice?.id ? updateFeatureChoiceAction : createFeatureChoiceAction,
  )

  return (
      <Form hookForm={form} className="space-y-4" action={createOrUpdateFeatureChoice} id={featureChoice?.id} onComplete={onComplete} >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <FormInput name="name" label="Name" defaultValue={featureChoice?.name} placeholder="Name" />
          </div>
          <div className="space-y-2">
            <FormInput name="numberOfChoices" label="Number Of Choices" type="number" defaultValue={featureChoice?.numberOfChoices} min={1} step={1} />
          </div>
        </div>
        <div className="space-y-2">
          <FormTextarea
            name="description"
            label="Description"
            defaultValue={featureChoice?.description}
            placeholder="Describe this feature choice group"
            rows={4}
          />
        </div>


        <SubmitButtonWithLoading
          loadingText={featureChoice ? 'Updating featureChoice' : 'Creating featureChoice'}
          text={featureChoice ? 'Update' : 'Create'}
        />
      </Form>
  )
}

export default FeatureChoiceForm
