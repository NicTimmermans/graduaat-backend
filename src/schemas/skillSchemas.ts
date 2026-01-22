import { z } from 'zod'

export const skillSchema = z.object({
  id: z.uuid(),
  name: z
    .string()
    .min(3, {error: 'The name must be at least 3 characters long.'})
    .max(255, {error: "The name can't be longer than 255 characters."}),
  ability: z.enum([
    'Strength',
    'Dexterity',
    'Constitution',
    'Intelligence',
    'Wisdom',
    'Charisma',
  ]),
})

export const createSkillSchema = skillSchema.omit({ id: true })
export const deleteSkillSchema = skillSchema.pick({ id: true })