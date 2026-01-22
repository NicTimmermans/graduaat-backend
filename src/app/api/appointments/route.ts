import {created, ok} from '@/lib/routeResponses'
import {protectedApiRoute} from '@/lib/apiRoute'
import {createAppointment, getAppointmentsForCurrentUser} from '@/dal/appointments'
import {createAppointmentSchema} from '@/schemas/appointmentSchemas'

export const GET = protectedApiRoute({
  routeFn: async ({profile, logger}) => {
    const appointments = await getAppointmentsForCurrentUser(profile.id)

    logger.info(`Appointments fetched for user: ${profile.email}`)
    return ok(appointments)
  },
})

export const POST = protectedApiRoute({
  schema: createAppointmentSchema,
  routeFn: async ({data, profile, logger}) => {
    const appointment = await createAppointment({...data, userId: profile.id})

    logger.info(`Appointment created: ${appointment.id}`)
    return created(appointment)
  },
})
