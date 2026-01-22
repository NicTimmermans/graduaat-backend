'use server'

import { revalidatePath } from 'next/cache'
import {protectedServerFunction } from '@/lib/serverFunctions'
import {
  connectCharacterClass,
  disconnectCharacterClass,
} from '@/dal/characterClasses'
import { characterClassSchema } from '@/schemas/characterClassSchemas'

export const connectCharacterClassServerFunction = protectedServerFunction({
  schema: characterClassSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await connectCharacterClass(data.characterId, data.classId)
      logger.info(`Class ${data.classId} connected to character ${data.characterId}`)
      revalidatePath(`/characters/${data.characterId}`)
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed connect attempt for character and class.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Connect character class',
})

export const disconnectCharacterClassServerFunction = protectedServerFunction({
  schema: characterClassSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await disconnectCharacterClass(data.characterId, data.classId)
      logger.info(`Class ${data.classId} disconnected from character ${data.characterId}`)
      revalidatePath(`/characters/${data.characterId}`)
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed disconnect attempt for character and class.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Disconnect character class',
})
