'use server'

import { revalidatePath } from 'next/cache'
import { protectedFormAction, protectedServerFunction } from '@/lib/serverFunctions'
import { createCharacter, updateCharacter, deleteCharacter } from '@/dal/characters'
import {
  characterSchema,
  createCharacterSchema,
  deleteCharacterSchema,
} from '@/schemas/characterSchemas'

export const createCharacterAction = protectedFormAction({
  schema: createCharacterSchema,
  serverFn: async ({ data, logger, profile }) => {
    try {
      const character = await createCharacter({
        userId: profile.id,
        ...data
      })
      logger.info(`Character created: ${character.id}`)
      revalidatePath('/characters')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed create attempt for character.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Create character action',
})

export const updateCharacterAction = protectedFormAction({
  schema: characterSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await updateCharacter(data)
      logger.info(`Character updated: ${data.id}`)
      revalidatePath('/characters')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed update attempt for character.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Update character action',
})

export const deleteCharacterServerFunction = protectedServerFunction({
  schema: deleteCharacterSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await deleteCharacter(data.id)
      logger.info(`Character deleted: ${data.id}`)
      revalidatePath('/characters')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed delete attempt for character.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Delete character action',
})
