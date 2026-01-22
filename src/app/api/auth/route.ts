import {getUserByEmail, startSession} from '@/dal/users'
import {getSalt, hashOptions, verifyPassword} from '@/lib/passwordUtils'
import {ok, unauthorized} from '@/lib/routeResponses'
import {createStatefulJwtToken} from '@/lib/jwtUtils'
import {publicApiRoute} from '@/lib/apiRoute'
import {signInSchema} from '@/schemas/userSchemas'

export const POST = publicApiRoute({
  schema: signInSchema,
  routeFn: async ({data, logger}) => {
    const user = await getUserByEmail(data.email)

    const timingSafePassword = `${hashOptions.iterations}$${hashOptions.keyLength}$preventTimingBasedAttacks123$${getSalt()}`
    const isValidPassword = verifyPassword(user?.password ?? timingSafePassword, data.password)

    if (!isValidPassword) {
      logger.warn(`Failed sign in attempt for ${data.email}.`)
      return unauthorized()
    }

    logger.info(`Successful authentication request for ${user!.id}`)

    const session = await startSession(user!.id, user!.role)
    logger.info(`New session started: ${session.id}, ends at ${session.activeUntil.toISOString()}`)

    const jwt = createStatefulJwtToken(session)

    return ok({jwt})
  },
})