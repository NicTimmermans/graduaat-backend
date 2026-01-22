import {protectedApiRoute} from '@/lib/apiRoute'
import {ok} from '@/lib/routeResponses'
import {getMainClasses} from '@/dal/classes'

export const GET = protectedApiRoute({
  routeFn: async ({logger}) => {
    const classes = await getMainClasses()

    logger.info(`Classes fetched`)
    return ok(classes)
  },
})