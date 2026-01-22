import {created, ok} from '@/lib/routeResponses'
import {protectedApiRoute} from '@/lib/apiRoute'
import {createCharacter, getAllCharactersForUser} from '@/dal/characters'
import {createCharacterSchema} from '@/schemas/characterSchemas'

export const GET = protectedApiRoute({
  routeFn: async ({profile, logger}) => {
    const characters = await getAllCharactersForUser(profile.id)

    logger.info(`Characters fetched for user: ${profile.email}`)
    return ok(characters)
  },
})

export const POST = protectedApiRoute({
  schema: createCharacterSchema,
  routeFn: async ({data, profile, logger}) => {
    const character = await createCharacter({...data, userId: profile.id})

    logger.info(`Character created: ${character.id}`)
    return created(character)
  },
})
