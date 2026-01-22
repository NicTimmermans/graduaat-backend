import type {z} from 'zod'
import {genericSchema} from '@/schemas/genericSchemas'

export const raceSchema = genericSchema

export const createRaceSchema = raceSchema.omit({id: true}) satisfies z.ZodTypeAny
export const deleteRaceSchema = raceSchema.pick({id: true}) satisfies z.ZodTypeAny
