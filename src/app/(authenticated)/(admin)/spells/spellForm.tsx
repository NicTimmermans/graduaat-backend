'use client'

import type {FunctionComponent} from 'react'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import {type Spell} from '@/generated/prisma/client'
import {MagicSchool, ActionEconomy} from '@/generated/prisma/enums'
import {createSpellAction, updateSpellAction} from '@/serverFunctions/spells'
import {createSpellSchema, spellSchema} from '@/schemas/spellSchemas'
import FormSelect from '@/components/custom/formSelect'
import {prismaEnumToArray} from '@/lib/prismaEnumToArray'
import FormTextarea from '@/components/custom/formTextArea'

interface SpellFormProps {
  spell?: Spell | null
  onComplete: () => void
}
const levels = [
  {value: "0", label: 'Cantrip'},
  {value: "1", label: 'Level 1'},
  {value: "2", label: 'Level 2'},
  {value: "3", label: 'Level 3'},
  {value: "4", label: 'Level 4'},
  {value: "5", label: 'Level 5'},
  {value: "6", label: 'Level 6'},
  {value: "7", label: 'Level 7'},
  {value: "8", label: 'Level 8'},
  {value: "9", label: 'Level 9'},
]

const SpellForm: FunctionComponent<SpellFormProps> = ({spell, onComplete}) => {
  const [form, createOrUpdateSpell] = useZodValidatedForm(
    spell?.id ? spellSchema : createSpellSchema,
    spell?.id ? updateSpellAction : createSpellAction,
  )
  return (
    <Form hookForm={form} className="space-y-4" action={createOrUpdateSpell} id={spell?.id} onComplete={onComplete}>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2 md:col-span-2">
          <FormInput name="name" label="Name" defaultValue={spell?.name} placeholder="Name" />
        </div>
        <div className="space-y-2">
          <FormSelect
            name="spellLevel"
            label="Spell Level"
            options={levels}
            defaultValue={`${spell?.spellLevel}`}
          />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <FormSelect
            name="magicSchool"
            label="Magic School"
            options={prismaEnumToArray(MagicSchool)}
            defaultValue={spell?.magicSchool as string}
          />
        </div>
        <div className="space-y-2">
          <FormSelect
            name="actionEconomy"
            label="Action Economy"
            options={prismaEnumToArray(ActionEconomy)}
            defaultValue={spell?.actionEconomy as string}
          />
        </div>
      </div>
      <div className="space-y-2">
        <FormTextarea
          name="description"
          label="Description"
          defaultValue={spell?.description}
          placeholder="Describe this spell"
          rows={4}
        />
      </div>

      <SubmitButtonWithLoading
        loadingText={spell ? 'Updating spell' : 'Creating spell'}
        text={spell ? 'Update' : 'Create'}
      />
    </Form>
  )
}

export default SpellForm
