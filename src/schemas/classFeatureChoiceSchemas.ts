import { z } from 'zod'

export const classFeatureChoiceSchema = z.object({
  id: z.uuid(),
  classId: z.uuid(),
  featureChoiceId: z.uuid(),
  obtainedAtLevel: z.preprocess(x => (Number(x)), z.number().int().min(1)),
})

export const createClassFeatureChoiceSchema = classFeatureChoiceSchema.omit({ id: true })
export const updateClassFeatureChoiceSchema = classFeatureChoiceSchema.omit({ featureChoiceId: true })
export const deleteClassFeatureChoiceSchema = classFeatureChoiceSchema.pick({ id: true })
