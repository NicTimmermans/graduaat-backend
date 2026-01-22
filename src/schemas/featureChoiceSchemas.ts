import { z } from 'zod'
import { genericSchema } from '@/schemas/genericSchemas'

export const featureChoiceSchema = genericSchema.extend({
  numberOfChoices: z.preprocess(x => (Number(x)), z.number().int().min(1)),
})

export const createFeatureChoiceSchema = featureChoiceSchema.omit({ id: true })
export const deleteFeatureChoiceSchema = featureChoiceSchema.pick({ id: true })
