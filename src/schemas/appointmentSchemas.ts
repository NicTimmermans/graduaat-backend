import { z } from 'zod'

export const appointmentSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  description: z.string(),
  date: z.preprocess(date => (typeof date === 'string' ? new Date(date) : date), z.date()),
  characterId: z.preprocess(x => ((x === '' || x === 'None') ? null : x), z.union([z.uuid().optional(), z.literal(null)])),
})

export const createAppointmentSchema = appointmentSchema.omit({ id: true })
export const deleteAppointmentSchema = appointmentSchema.pick({ id: true })
