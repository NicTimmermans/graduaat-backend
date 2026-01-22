'use server'

import { revalidatePath } from 'next/cache'
import {
  createSkillProficiency,
  updateSkillProficiency,
  deleteSkillProficiency,
} from '@/dal/skillProficiencies'
import {protectedServerFunction, protectedFormAction} from '@/lib/serverFunctions'
import {
  createSkillProficiencySchema,
  updateSkillProficiencySchema,
  deleteSkillProficiencySchema,
} from '@/schemas/skillProficiencySchemas'

export const createSkillProficiencyAction = protectedFormAction({
  schema: createSkillProficiencySchema,
  serverFn: async ({ data, logger }) => {
    try {
      const skillProficiency = await createSkillProficiency(data)
      logger.info(`SkillProficiency created: ${skillProficiency.id}`)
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
      logger.warn(`Failed create attempt for skillProficiency.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Create skill proficiency action',
})

export const updateSkillProficiencyAction = protectedFormAction({
  schema: updateSkillProficiencySchema,
  serverFn: async ({ data, logger }) => {
    try {
      await updateSkillProficiency(data)
      logger.info(`SkillProficiency updated: ${data.id}`)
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
      logger.warn(`Failed update attempt for skillProficiency.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Update skill proficiency action',
})

export const deleteSkillProficiencyServerFunction = protectedServerFunction({
  schema: deleteSkillProficiencySchema,
  serverFn: async ({ data, logger }) => {
    try {
      await deleteSkillProficiency(data.id)
      logger.info(`SkillProficiency deleted: ${data.id}`)
      revalidatePath(`/characters/${data.id}`)
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed delete attempt for skillProficiency.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Delete skill proficiency action',
})

