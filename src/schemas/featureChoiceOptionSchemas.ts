import { z } from 'zod'

export const featureChoiceOptionSchema = z.object({
  id: z.uuid(),
  featureChoiceId: z.uuid(),
  featureId: z.uuid(),
})

export const featureChoiceOptionNoIdSchema =
  featureChoiceOptionSchema.omit({ id: true })

