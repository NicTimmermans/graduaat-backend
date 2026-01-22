import {z} from 'zod'

export const levelupSearchParamSchema = z.object({
  classId: z.uuid(),
  level: z.preprocess(x => (Number(x)), z.number().int().min(1)),
}) satisfies z.ZodTypeAny
