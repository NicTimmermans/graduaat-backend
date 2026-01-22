import type {Prisma} from '@/generated/prisma/client'

export const AppointmentWithCharacterInclude = {
  character: true,
} satisfies Prisma.AppointmentInclude

export type AppointmentWithCharacter = Prisma.AppointmentGetPayload<{include: typeof AppointmentWithCharacterInclude}>