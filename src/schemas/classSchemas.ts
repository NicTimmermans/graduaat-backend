import { z } from 'zod'
import { genericSchema } from '@/schemas/genericSchemas'

export const classSchema = genericSchema.extend({
  customText: z.string().refine(
    val =>
      (val.includes('[name]') && val.includes('[date]')),
    {
      message: 'customText must include both "[name]" and "[date]"',
    }
  ),
  subclassChoiceLevel: z.preprocess(x => (Number(x)), z.number().int().min(1)),
  superClassId: z.uuid().nullable().optional(),
})

export const createClassSchema = classSchema.omit({ id: true })
export const deleteClassSchema = classSchema.pick({ id: true })
export const disconnectClassToSubclassSchema = classSchema.pick({ id: true, superClassId: true })
export const connectClassToSubclassSchema = classSchema.pick({ id: true }).extend({
  superClassId: z.uuid(),
})

