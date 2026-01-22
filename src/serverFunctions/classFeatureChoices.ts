'use server'

import { revalidatePath } from 'next/cache'
import { protectedServerFunction } from '@/lib/serverFunctions'
import {createClassFeatureChoice, updateClassFeatureChoice, deleteClassFeatureChoice} from '@/dal/classFeatureChoices'
import {
  createClassFeatureChoiceSchema,
  deleteClassFeatureChoiceSchema,
  updateClassFeatureChoiceSchema,
} from '@/schemas/classFeatureChoiceSchemas'

export const createClassFeatureChoiceServerFunction = protectedServerFunction({
  schema: createClassFeatureChoiceSchema,
  serverFn: async ({ data, logger }) => {
    try {
      const classFeatureChoice = await createClassFeatureChoice(data)
      logger.info(`ClassFeatureChoice created: ${classFeatureChoice.id}`)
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
      logger.warn(`Failed create attempt for classFeatureChoice.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Create class feature choice action',
})

export const updateClassFeatureChoiceServerFunction = protectedServerFunction({
  schema: updateClassFeatureChoiceSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await updateClassFeatureChoice(data)
      logger.info(`ClassFeatureChoice updated: ${data.id}`)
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
      logger.warn(`Failed update attempt for classFeatureChoice.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Update class feature choice action',
})

export const deleteClassFeatureChoiceServerFunction = protectedServerFunction({
  schema: deleteClassFeatureChoiceSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await deleteClassFeatureChoice(data.id)
      logger.info(`ClassFeatureChoice deleted: ${data.id}`)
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
      logger.warn(`Failed delete attempt for classFeatureChoice.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Delete class feature choice action',
})
