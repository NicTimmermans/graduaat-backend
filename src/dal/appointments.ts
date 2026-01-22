import 'server-only'
import {prismaClient} from './prismaClient'
import type {Appointment, Prisma} from '@/generated/prisma/client'
import type {AppointmentWithCharacter} from '@/models/appointment'

export type CreateAppointmentParams = Prisma.AppointmentUncheckedCreateInput

export function createAppointment({ userId, ...appointment}: CreateAppointmentParams): Promise<Appointment> {
  return prismaClient.$transaction((tx) => {
    if (appointment.characterId) {
      const character = tx.character.findFirst({
        where: {
          id: appointment.characterId,
          userId: userId,
        },
        select: { id: true },
      })

      if (!character) {
        throw new Error('Character not found or does not belong to user')
      }
    }

    return tx.appointment.create({
      data: {
        title: appointment.title,
        description: appointment.description,
        date: appointment.date,
        user: {
          connect: { id: userId },
        },
        ...(appointment.characterId && {
          character: {
            connect: { id: appointment.characterId },
          },
        }),
      },
    })
  })
}

export async function getAppointmentsForCurrentUser(userId: string): Promise<AppointmentWithCharacter[]> {
  return prismaClient.appointment.findMany({
    where: {
      userId: userId,
    },
    include: {
      character: true,
    },
  });
}

export type UpdateAppointmentParams = Prisma.AppointmentUncheckedUpdateInput & {id: string;}

export function updateAppointment({id, ...appointmentData}: UpdateAppointmentParams): Promise<Appointment> {
  return prismaClient.$transaction(async (tx) => {
    // Ensure appointment belongs to user
    const appointment = await tx.appointment.findFirst({
      where: {
        id: id,
        userId: appointmentData.userId as string | undefined,
      },
      select: { id: true, characterId: true },
    })

    if (!appointment) {
      throw new Error('Appointment not found or appointment does now belong to user')
    }

    if (appointmentData.characterId !== appointment.characterId)
    {
      if (appointmentData.characterId !== undefined && appointmentData.characterId !== null) {
        const character = await tx.character.findFirst({
          where: {
            id: appointmentData.characterId as string | undefined,
            userId: appointmentData.userId as string | undefined,
          },
          select: { id: true },
        })

        if (!character) {
          throw new Error('Character not found or does not belong to user')
        }
      }
    }

    return tx.appointment.update({
      where: { id: id },
      data: {
        ...appointmentData,
        ...(appointmentData.characterId !== undefined && {
          characterId: appointmentData.characterId, // can be null
        }),
      },
    })
  })
}

export async function deleteAppointment(id: string): Promise<void> {
  await prismaClient.appointment.delete({where: {id}})
}