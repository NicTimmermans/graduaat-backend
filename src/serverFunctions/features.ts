'use server'

import { revalidatePath } from 'next/cache'
import { protectedFormAction, protectedServerFunction } from '@/lib/serverFunctions'
import {
  createFeature,
  updateFeature,
  deleteFeature,
} from '@/dal/features'
import {
  featureSchema,
  createFeatureSchema,
  deleteFeatureSchema,
} from '@/schemas/featureSchemas'

export const createFeatureAction = protectedFormAction({
  schema: createFeatureSchema,
  serverFn: async ({ data, logger }) => {
    try {
      const feature = await createFeature(data)
      logger.info(`Feature created: ${feature.id}`)
      revalidatePath('/features')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed create attempt for feature.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Create feature action',
})

export const updateFeatureAction = protectedFormAction({
  schema: featureSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await updateFeature(data)
      logger.info(`Feature updated: ${data.id}`)
      revalidatePath('/features')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed update attempt for feature.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Update feature action',
})

export const deleteFeatureServerFunction = protectedServerFunction({
  schema: deleteFeatureSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await deleteFeature(data.id)
      logger.info(`Feature deleted: ${data.id}`)
      revalidatePath('/features')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed create attempt for feature.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Delete feature action',
})
