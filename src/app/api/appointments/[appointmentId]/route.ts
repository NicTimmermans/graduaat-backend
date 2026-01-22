import {ok} from '@/lib/routeResponses'
import {protectedApiRoute} from '@/lib/apiRoute'
import {updateAppointmentSchema} from '@/schemas/appointmentSchemas'
import {deleteAppointment, updateAppointment} from '@/dal/appointments'

interface RouteParams {
  appointmentId: string
}


export const PUT = protectedApiRoute({
  schema: updateAppointmentSchema,
  routeFn: async ({data ,logger}, {appointmentId}: RouteParams) => {
    const appointment = await updateAppointment({id: appointmentId, ...data})

    logger.info(`Appointment updated: ${appointmentId}`)
    return ok(appointment)
  },
})

export const DELETE = protectedApiRoute({
  routeFn: async ({logger}, {appointmentId}: RouteParams) => {
    await deleteAppointment(appointmentId)

    logger.info(`Appointment deleted: ${appointmentId}`)
    return ok()
  },
})