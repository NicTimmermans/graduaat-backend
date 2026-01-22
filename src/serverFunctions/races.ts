'use server'

import {revalidatePath} from 'next/cache'
import {protectedFormAction, protectedServerFunction} from '@/lib/serverFunctions'
import {createRace, deleteRace, updateRace} from '@/dal/races'
import {
  createRaceSchema,
  deleteRaceSchema,
  raceSchema,
} from '@/schemas/raceSchemas'

export const createRaceAction = protectedFormAction({
  schema: createRaceSchema,
  serverFn: async ({data, logger}) => {
    try {
      const race = await createRace({...data})
      logger.info(`New race created: ${race.id}`)
      revalidatePath('/races')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed create attempt for race.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Create race action',
})

export const deleteRaceServerFunction = protectedServerFunction({
  schema: deleteRaceSchema,
  serverFn: async ({data, logger}) => {
    try {
      await deleteRace(data.id)
      logger.info(`Race deleted: ${data.id}`)
      revalidatePath('/races')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed update attempt for race.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Delete race action',
})

export const updateRaceAction = protectedFormAction({
  schema: raceSchema,
  serverFn: async ({data, logger}) => {
    try {
      await updateRace({...data})
      logger.info(`Race updated: ${data.id}`)
      revalidatePath('/races')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed delete attempt for race.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Update race action',
})
