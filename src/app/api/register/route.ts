import {createUser, getUserByEmail, startSession} from '@/dal/users'
import {badRequest, created} from '@/lib/routeResponses'
import {createStatefulJwtToken} from '@/lib/jwtUtils'
import {publicApiRoute} from '@/lib/apiRoute'
import {registerSchema} from '@/schemas/userSchemas'

export const POST = publicApiRoute({
  schema: registerSchema,
  routeFn: async ({data: {passwordConfirmation: _, ...data}, logger}) => {
    const existingUser = await getUserByEmail(data.email)

    if (existingUser) {
      logger.warn(`A user with email ${data.email} already exists.`)
      return badRequest(data)
    }

    const user = await createUser(data)
    logger.info(`New user created: ${user.id}`)

    const session = await startSession(user.id, user.role)
    logger.info(`New session started: ${session.id}, ends at ${session.activeUntil.toISOString()}`)

    const jwt = createStatefulJwtToken(session)

    return created({jwt})
  },
})