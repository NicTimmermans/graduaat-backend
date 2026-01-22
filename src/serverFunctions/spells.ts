'use server'

import { revalidatePath } from 'next/cache'
import { protectedFormAction, protectedServerFunction } from '@/lib/serverFunctions'
import { createSpell, updateSpell, deleteSpell } from '@/dal/spells'
import { spellSchema, createSpellSchema, deleteSpellSchema } from '@/schemas/spellSchemas'

export const createSpellAction = protectedFormAction({
  schema: createSpellSchema,
  serverFn: async ({ data, logger }) => {
    try {
      const spell = await createSpell(data)
      logger.info(`New spell created: ${spell.id}`)
      revalidatePath('/spells')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed create attempt for spell.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Create spell action',
})

export const updateSpellAction = protectedFormAction({
  schema: spellSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await updateSpell(data)
      logger.info(`Spell updated: ${data.id}`)
      revalidatePath('/spells')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed update attempt for spell.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Update spell action',
})

export const deleteSpellServerFunction = protectedServerFunction({
  schema: deleteSpellSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await deleteSpell(data.id)
      logger.info(`Spell deleted: ${data.id}`)
      revalidatePath('/spells')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed delete attempt for spell.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Delete spell action',
})
