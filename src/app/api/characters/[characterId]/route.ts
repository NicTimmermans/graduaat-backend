import {ok} from '@/lib/routeResponses'
import {protectedApiRoute} from '@/lib/apiRoute'
import {deleteCharacter, getCharacterForUserAtLevel, updateCharacter} from '@/dal/characters'
import {
  searchParamCharacterSchema,
  updateCharacterSchema,
  updateClassAndFeatureDecisionsSchema,
} from '@/schemas/characterSchemas'
import {getClassIdsOfCharacter} from '@/dal/classes'
import {getFeatureIdsOfCharacter} from '@/dal/features'
import {connectManyCharacterClasses, disconnectManyCharacterClasses} from '@/dal/characterClasses'
import {
  connectManyCharacterFeatureDecisions,
  disconnectManyCharacterFeatureDecisions,
} from '@/dal/characterFeatureDecisions'

interface RouteParams {
  characterId: string
}

export const GET = protectedApiRoute({
  schema: searchParamCharacterSchema,
  routeFn: async ({data, profile, logger}, {characterId}: RouteParams) => {
    const contact = await getCharacterForUserAtLevel(characterId, profile.id, data.level)

    logger.info(`Character fetched : ${characterId}`)
    return ok(contact)
  },
  type: 'searchParams'
})

export const PUT = protectedApiRoute({
  schema: updateCharacterSchema,
  routeFn: async ({data ,logger}, {characterId}: RouteParams) => {
    const updatedContact = await updateCharacter({id: characterId, ...data})

    logger.info(`Character updated: ${characterId}`)
    return ok(updatedContact)
  },
})

export const DELETE = protectedApiRoute({
  routeFn: async ({logger}, {characterId}: RouteParams) => {
    await deleteCharacter(characterId)

    logger.info(`Character deleted: ${characterId}`)
    return ok()
  },
})

export const PATCH = protectedApiRoute({
  schema: updateClassAndFeatureDecisionsSchema,
  routeFn: async ({data ,logger}, {characterId}: RouteParams) => {

    const currentClasses = (await getClassIdsOfCharacter(characterId)).map(c => c.id)
    const currentFeatures = (await getFeatureIdsOfCharacter(characterId)).map(f => f.id)

    const classesToAdd = data.classIds.filter(c => !currentClasses.includes(c))
    const featuresToAdd = data.featureIds.filter(f => !currentFeatures.includes(f))

    const classesToRemove = currentClasses.filter(c => !data.classIds.includes(c))
    const featuresToRemove = currentFeatures.filter(f => !data.featureIds.includes(f))

    if (classesToAdd.length > 0) {
      await connectManyCharacterClasses(characterId, classesToAdd)
    }
    if (classesToRemove.length > 0) {
      await disconnectManyCharacterClasses(characterId, classesToRemove)
    }
    if (featuresToAdd.length > 0) {
      await connectManyCharacterFeatureDecisions(characterId, featuresToAdd)
    }
    if (featuresToRemove.length > 0) {
      await disconnectManyCharacterFeatureDecisions(characterId, featuresToRemove)
    }

    logger.info(`Character updated: ${characterId}`)
    return ok()
  },
})
