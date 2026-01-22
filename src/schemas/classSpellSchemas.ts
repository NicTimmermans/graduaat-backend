import { z } from 'zod'

export const classSpellSchema = z.object({
  id: z.uuid(),
  classId: z.uuid(),
  spellId: z.uuid(),
  obtainedAtLevel: z.preprocess(x => (Number(x)), z.number().int().min(1)),
})

export const createClassSpellSchema = classSpellSchema.omit({ id: true })
export const updateClassSpellSchema = classSpellSchema.omit({ spellId: true })
export const deleteClassSpellSchema = classSpellSchema.pick({ id: true })
