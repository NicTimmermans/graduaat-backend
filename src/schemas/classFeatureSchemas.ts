import { z } from 'zod'

export const classFeatureSchema = z.object({
  id: z.uuid(),
  classId: z.uuid(),
  featureId: z.uuid(),
  obtainedAtLevel: z.preprocess(x => (Number(x)), z.number().int().min(1)),
})

export const createClassFeatureSchema = classFeatureSchema.omit({ id: true })
export const updateClassFeatureSchema = classFeatureSchema.omit({ featureId: true })
export const deleteClassFeatureSchema = classFeatureSchema.pick({ id: true })
