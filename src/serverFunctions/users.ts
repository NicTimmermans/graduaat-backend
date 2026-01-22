/**
 * Het 'use server' directive wordt gebruikt om aan te geven dat de code in dit bestand enkel server actions bevat.
 * Server actions zijn asynchrone functies die enkel op de server uitgevoerd kunnen worden.
 * Een server action wordt automatisch geconverteerd naar HTTP endpoints door Next.js en kunnen dus aangeroepen worden
 * van op de client.
 *
 * Zodra het 'use server' directive toegevoegd wordt, mag het bestand enkel asynchrone functies exporteren.
 */
'use server'

import {redirect} from 'next/navigation'
import {revalidatePath} from 'next/cache'
import {createUser, deleteUser, getUserByEmail, startSession, stopSession, updateUser} from '@/dal/users'
import {getSalt, hashOptions, verifyPassword} from '@/lib/passwordUtils'
import {clearSessionCookie, getSessionId, setSessionCookie} from '@/lib/sessionUtils'
import {protectedFormAction, protectedServerFunction, publicFormAction} from '@/lib/serverFunctions'
import {
  createUserWithRoleSchema,
  deleteUserSchema,
  registerSchema,
  signInSchema,
  updateUserSchema,
} from '@/schemas/userSchemas'
import type { Route } from "next"
import {Role} from '@/generated/prisma/enums'

export const registerAction = publicFormAction({
  schema: registerSchema,
  serverFn: async ({data: {passwordConfirmation: _, ...data}, logger}) => {
    const existingUser = await getUserByEmail(data.email)

    if (existingUser) {
      logger.warn(`Failed register attempt for ${data.email}.`)
      return {
        success: false,
        errors: {
          errors: ['A user with email ${data.email} already exists.'],
        },
      }
    }
    const user = await createUser(data)
    logger.info(`New user created: ${user.id}`)

    const session = await startSession(user.id, user.role)
    logger.info(`New session started: ${session.id}, ends at ${session.activeUntil.toISOString()}`)

    await setSessionCookie(session)
    redirect('/dashboard' as Route)
  },
  functionName: 'Register action',
  globalErrorMessage: "We couldn't create an account for you, please try again or log in with an existing account.",
})

export const signInAction = publicFormAction({
  schema: signInSchema,
  serverFn: async ({data, logger}) => {
    const user = await getUserByEmail(data.email)

    // Als we meteen een unauthorized terug geven nadat een gebruiker niet gevonden is in de database, kan een aanvaller
    // hieruit afleiden dat het e-mailadres niet bestaat.
    // Vervolgens kan de aanvaller overgaan naar andere email adressen, en moet deze geen tijd meer spenderen aan het adres
    // dat niet bestaat.
    // Als oplossing voegen we een alternatief wachtwoord toe dat gebruikt wordt als de gebruiker niet gevonden is in de
    // database.
    // Omdat we nu in alle gevallen een wachtwoord hashen, is het moeilijker om te bepalen of een e-mailadres bestaat of
    // niet op basis van de response tijd.
    const timingSafePassword = `${hashOptions.iterations}$${hashOptions.keyLength}$preventTimingBasedAttacks123$${getSalt()}`
    const isValidPassword = verifyPassword(user?.password ?? timingSafePassword, data.password)

    if (!isValidPassword) {
      logger.warn(`Failed sign in attempt for ${data.email}.`)
      return {
        success: false,
        errors: {
          errors: ['No account found with the given email/password combination.'],
        },
      }
    }

    logger.info(`Successful authentication request for ${user!.id}`)
    const session = await startSession(user!.id, user!.role)
    logger.info(`New session started: ${session.id}, ends at ${session.activeUntil.toISOString()}`)

    await setSessionCookie(session)

    // De gebruiker is ingelogd, dus redirecten we naar de contactenpagina.
    redirect('/dashboard' as Route)
  },
  functionName: 'Sign in action',
})

/**
 * Pas de profielgegevens van de ingelogde gebruiker aan.
 *
 * @param _prevData De vorige data die ingestuurd werd naar de actie. We maken hier geen gebruik van, de parameter is
 * enkel aanwezig om de signatuur van de functie gelijkt te stellen met wat Next.js/React verwacht.
 * @param formData De data die ingestuurd werd naar de actie.
 */
export const updateUserAction = protectedFormAction({
  schema: updateUserSchema,
  serverFn: async ({data, logger, profile}) => {
    if (profile.id === data.id){
      if (data.role !== Role.Admin)
      {
        logger.warn(`Failed update attempt for ${profile.email}.`)
        return {
          success: false,
          errors: {
            errors: ['Cannot change role of current profile'],
          },
        }
      }
    }
    await updateUser({...data, id: data.id})

    // Het profiel wordt gebruikt in de Navbar component, aangezien deze component op de homepagina staat moeten we
    // het root path van de applicatie revalideren.
    revalidatePath('/', 'layout')
  },
  functionName: 'Update account action',
})

/**
 * Log uit en redirect naar de homepagina.
 */
export const signOutServerFunction = protectedServerFunction({
  serverFn: async ({logger}) => {
    // Deze server action heeft geen parameters, dit betekent dat we deze actie niet kunnen aanroepen via een formulier.
    // De action kan echter wel gewoon opgeroepen worden als klik handler op een knop.
    const sessionId = await getSessionId()

    if (sessionId) {
      await stopSession(sessionId)
      logger.info(`Session stopped: ${sessionId}.`)

      await clearSessionCookie()
    }

    redirect('/login')
  },
  functionName: 'Sign out action',
})
export const createUserAction = publicFormAction({
  schema: createUserWithRoleSchema,
  serverFn: async ({data: {passwordConfirmation: _, ...data}, logger}) => {
    const user = await createUser(data)
    logger.info(`New user created: ${user.id}`)
    revalidatePath('/accounts')
  },
  functionName: 'CreateUser action',
  globalErrorMessage: "We couldn't create an account for you, please try again or log in with an existing account.",
})

export const deleteAccountServerFunction = protectedServerFunction({
  schema: deleteUserSchema,
  serverFn: async ({ data, logger, profile }) => {
    if (profile.id === data.id){
      logger.warn(`Failed delete attempt for ${profile.email}.`)
      return {
        success: false,
        errors: {
          errors: ['Cannot delete current profile'],
        },
      }
    }
    await deleteUser(data.id)
    logger.info(`Account deleted: ${data.id}`)
    revalidatePath('/accounts')
  },
  functionName: 'Delete account action',
})
