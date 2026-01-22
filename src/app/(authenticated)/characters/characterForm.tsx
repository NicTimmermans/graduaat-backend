'use client'

import type {FunctionComponent} from 'react'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import type {Character, Race} from '@/generated/prisma/client'
import {createCharacterAction, updateCharacterAction} from '@/serverFunctions/characters'
import {createCharacterSchema, characterSchema} from '@/schemas/characterSchemas'
import FormTextarea from '@/components/custom/formTextArea'
import {Label} from '@/components/ui/label'
import FormSelect from '@/components/custom/formSelect'

interface CharacterFormProps {
  character?: Character | null
  races: Race[]
  onComplete: () => void
}

const CharacterForm: FunctionComponent<CharacterFormProps> = ({character, races, onComplete}) => {
  const [form, createOrUpdateCharacter] = useZodValidatedForm(
    character?.id ? characterSchema : createCharacterSchema,
    character?.id ? updateCharacterAction : createCharacterAction,
  )

  return (
      <Form hookForm={form} className="space-y-4" action={createOrUpdateCharacter} id={character?.id} onComplete={onComplete} >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <FormInput name="name" label="Name" defaultValue={character?.name} placeholder="Name" />
          </div>
          <div className="space-y-2">
            <FormSelect
              name="raceId"
              options={races}
              placeholder="Select a race"
              label="Race"
              labelExtractor={r => r.name}
              valueExtractor={r => r.id}
              defaultValue={character?.raceId}
            />
          </div>
        </div>

        <div className="space-y-2">
          <FormTextarea
            name="description"
            label="Description"
            defaultValue={character?.description}
            placeholder="Describe this character"
            rows={4}/>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <FormInput name="level" label="Level" type="number" defaultValue={character?.level} min={1} max={20} step={1} />
          </div>
          <div className="space-y-2">
            <FormInput name="experience" label="Experience points" type="number" defaultValue={character?.experience} min={0}/>
          </div>
        </div>

        <div className="space-y-3">
          <Label>Ability Scores</Label>
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            <FormInput name="strength" label="STR" type="number" defaultValue={character?.strength} min={1} max={30} step={1}/>
            <FormInput name="dexterity" label="DEX" type="number" defaultValue={character?.dexterity} min={1} max={30} step={1}/>
            <FormInput name="constitution" label="CON" type="number" defaultValue={character?.constitution} min={1} max={30} step={1}/>
            <FormInput name="intelligence" label="INT" type="number" defaultValue={character?.intelligence} min={1} max={30} step={1}/>
            <FormInput name="wisdom" label="WIS" type="number" defaultValue={character?.wisdom} min={1} max={30} step={1}/>
            <FormInput name="charisma" label="CHA" type="number" defaultValue={character?.charisma} min={1} max={30} step={1}/>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <FormInput name="hitPoints" label="Hit points" type="number" defaultValue={character?.hitPoints} min={0}/>
          </div>
          <div className="space-y-2">
            <FormInput name="armorClass" label="Armor class" type="number" defaultValue={character?.armorClass} min={0} max={30} step={1}/>
          </div>
        </div>


        <SubmitButtonWithLoading
          loadingText={character ? 'Updating character' : 'Creating character'}
          text={character ? 'Update' : 'Create'}
        />
      </Form>
  )
}

export default CharacterForm
