import { z } from 'zod'
import { genericSchema } from '@/schemas/genericSchemas'

export const characterSchema = genericSchema.extend({
  level: z.preprocess(x => (Number(x)), z.number().int().min(0).max(20)),
  experience: z.preprocess(x => (Number(x)), z.number().int().min(0)),
  hitPoints: z.preprocess(x => (Number(x)), z.number().int().min(0)),
  armorClass: z.preprocess(x => (Number(x)), z.number().int().min(0).max(30)),

  strength: z.preprocess(x => (Number(x)), z.number().int().min(1).max(30)),
  dexterity: z.preprocess(x => (Number(x)), z.number().int().min(1).max(30)),
  constitution: z.preprocess(x => (Number(x)), z.number().int().min(1).max(30)),
  intelligence: z.preprocess(x => (Number(x)), z.number().int().min(1).max(30)),
  wisdom: z.preprocess(x => (Number(x)), z.number().int().min(1).max(30)),
  charisma: z.preprocess(x => (Number(x)), z.number().int().min(1).max(30)),

  raceId: z.uuid(),
})

export const createCharacterSchema = characterSchema.omit({ id: true })
export const updateCharacterSchema = characterSchema.omit({ id: true })
export const deleteCharacterSchema = characterSchema.pick({ id: true })
export const searchParamCharacterSchema = characterSchema.pick({ level: true })

export const updateClassAndFeatureDecisionsSchema = z.object({
  classIds: z.array(z.string()),
  featureIds: z.array(z.string()),
});