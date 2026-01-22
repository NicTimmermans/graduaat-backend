import { z } from 'zod'

export const characterClassSchema = z.object({
  characterId: z.uuid(),
  classId: z.uuid(),
})
