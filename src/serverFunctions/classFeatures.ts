'use server'

import { revalidatePath } from 'next/cache'
import { protectedServerFunction } from '@/lib/serverFunctions'
import {createClassFeature, updateClassFeature, deleteClassFeature} from '@/dal/classFeatures'
import {
  createClassFeatureSchema,
  deleteClassFeatureSchema,
  updateClassFeatureSchema,
} from '@/schemas/classFeatureSchemas'

export const createClassFeatureServerFunction = protectedServerFunction({
  schema: createClassFeatureSchema,
  serverFn: async ({ data, logger }) => {
    try {
      const classFeature = await createClassFeature(data)
      logger.info(`ClassFeature created: ${classFeature.id}`)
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
      logger.warn(`Failed create attempt for classFeature.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Create class feature action',
})

export const updateClassFeatureServerFunction = protectedServerFunction({
  schema: updateClassFeatureSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await updateClassFeature(data)
      logger.info(`ClassFeature updated: ${data.id}`)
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
      logger.warn(`Failed update attempt for classFeature.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Update class feature action',
})

export const deleteClassFeatureServerFunction = protectedServerFunction({
  schema: deleteClassFeatureSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await deleteClassFeature(data.id)
      logger.info(`ClassFeature deleted: ${data.id}`)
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
      logger.warn(`Failed delete attempt for classFeature.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Delete class feature action',
})
