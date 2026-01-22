import {protectedApiRoute} from '@/lib/apiRoute'
import {ok} from '@/lib/routeResponses'
import {getRaces} from '@/dal/races'

export const GET = protectedApiRoute({
  routeFn: async ({logger}) => {
    const races = await getRaces()

    logger.info(`Races fetched`)
    return ok(races)
  },
})