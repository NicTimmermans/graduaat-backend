import {protectedApiRoute} from '@/lib/apiRoute'
import {ok} from '@/lib/routeResponses'
import {levelupSearchParamSchema} from '@/schemas/levelupSchemas'
import {getSpellsForClassAtLevel} from '@/dal/spells'
import {getFeaturesForClassAtLevel} from '@/dal/features'
import {getFeatureChoicesForClassAtLevel} from '@/dal/featureChoices'
import type {LevelupData} from '@/models/levelupData'

export const GET = protectedApiRoute({
  schema: levelupSearchParamSchema,
  routeFn: async ({data, logger}) => {
    const spells = await getSpellsForClassAtLevel(data.classId, data.level)
    const features = await getFeaturesForClassAtLevel(data.classId, data.level)
    const featureChoices = await getFeatureChoicesForClassAtLevel(data.classId, data.level)

    const levelupData: LevelupData = {
      spells,
      features,
      featureChoices,
    }

    logger.info(`LevelupData fetched for class: ${data.classId} at level ${data.level}`)
    return ok(levelupData)
  },
  type: 'searchParams'
})