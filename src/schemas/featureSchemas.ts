import { z } from 'zod'
import { genericSchema } from '@/schemas/genericSchemas'

export const featureSchema = genericSchema.extend({
  allowChoiceOption: z.preprocess(x => (Boolean(x)), z.boolean()),
  actionEconomy: z.enum([
    'FreeAction',
    'Action',
    'BonusAction',
    'ActionBonusAction',
    'Reaction',
    'Passive',
  ]),
})

export const createFeatureSchema = featureSchema.omit({ id: true })
export const deleteFeatureSchema = featureSchema.pick({ id: true })
