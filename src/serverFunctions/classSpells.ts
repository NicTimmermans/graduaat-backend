'use server'

import { revalidatePath } from 'next/cache'
import {
  createClassSpell,
  updateClassSpell,
  deleteClassSpell,
} from '@/dal/classSpells'
import {protectedServerFunction} from '@/lib/serverFunctions'
import {
  createClassSpellSchema,
  deleteClassSpellSchema,
  updateClassSpellSchema,
} from '@/schemas/classSpellSchemas'

export const createClassSpellServerFunction = protectedServerFunction({
  schema: createClassSpellSchema,
  serverFn: async ({ data, logger }) => {
    try {
      const classSpell = await createClassSpell(data)
      logger.info(`ClassSpell created: ${classSpell.id}`)
      revalidatePath(`/classes/${data.classId}`)
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed create attempt for classSpell.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Create class spell action',
})

export const updateClassSpellServerFunction = protectedServerFunction({
  schema: updateClassSpellSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await updateClassSpell(data)
      logger.info(`ClassSpell updated: ${data.id}`)
      revalidatePath(`/classes/${data.classId}`)
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed update attempt for classSpell.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Update class spell action',
})

export const deleteClassSpellServerFunction = protectedServerFunction({
  schema: deleteClassSpellSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await deleteClassSpell(data.id)
      logger.info(`ClassSpell deleted: ${data.id}`)
      revalidatePath(`/classes/${data.id}`)
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed delete attempt for classSpell.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Delete class spell action',
})
