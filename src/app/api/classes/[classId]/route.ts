import {protectedApiRoute} from '@/lib/apiRoute'
import {ok} from '@/lib/routeResponses'
import {getSubClassesOfClass} from '@/dal/classes'

interface RouteParams {
  classId: string
}

export const GET = protectedApiRoute({
  routeFn: async ({logger}, {classId}: RouteParams) => {
    const classes = await getSubClassesOfClass(classId)

    logger.info(`Subclasses fetched for class: ${classId}`)
    return ok(classes)
  },
})