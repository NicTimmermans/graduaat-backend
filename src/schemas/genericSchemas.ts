import {z} from 'zod'

export const genericSchema = z.object({
  id: z.uuid(),
  name: z
    .string()
    .min(3, {error: 'The name must be at least 3 characters long.'})
    .max(255, {error: "The name can't be longer than 255 characters."}),
  description: z
    .string()
    .min(10, {error: 'The description must be at least 10 characters long.'})
    .max(1000, {error: "The description can't be longer than 1000 characters."}),
}) satisfies z.ZodTypeAny
