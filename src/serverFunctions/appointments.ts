'use server'

import { revalidatePath } from 'next/cache'
import { protectedFormAction, protectedServerFunction } from '@/lib/serverFunctions'
import {
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from '@/dal/appointments'
import {
  appointmentSchema,
  createAppointmentSchema,
  deleteAppointmentSchema,
} from '@/schemas/appointmentSchemas'

export const createAppointmentAction = protectedFormAction({
  schema: createAppointmentSchema,
  serverFn: async ({ data, logger, profile }) => {
    try {
      const appointment = await createAppointment({
        userId: profile.id,
        ...data
      })
      logger.info(`Appointment created: ${appointment.id}`)
      revalidatePath('/calendar')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed create attempt for appointment.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Create appointment action',
})

export const updateAppointmentAction = protectedFormAction({
  schema: appointmentSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await updateAppointment(data)
      logger.info(`Appointment updated: ${data.id}`)
      revalidatePath('/calendar')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed update attempt for appointment.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Update appointment action',
})

export const deleteAppointmentServerFunction = protectedServerFunction({
  schema: deleteAppointmentSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await deleteAppointment(data.id)
      logger.info(`Appointment deleted: ${data.id}`)
      revalidatePath('/calendar')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed delete attempt for appointment.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Delete appointment action',
})
