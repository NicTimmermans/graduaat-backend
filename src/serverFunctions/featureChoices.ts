'use server'

import { revalidatePath } from 'next/cache'
import { protectedFormAction, protectedServerFunction } from '@/lib/serverFunctions'
import {
  createFeatureChoice,
  updateFeatureChoice,
  deleteFeatureChoice,
} from '@/dal/featureChoices'
import {
  featureChoiceSchema,
  createFeatureChoiceSchema,
  deleteFeatureChoiceSchema,
} from '@/schemas/featureChoiceSchemas'

export const createFeatureChoiceAction = protectedFormAction({
  schema: createFeatureChoiceSchema,
  serverFn: async ({ data, logger }) => {
    try {
      const feature = await createFeatureChoice(data)
      logger.info(`Feature created: ${feature.id}`)
      revalidatePath('/feature-choices')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed create attempt for featureChoice.`)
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

export const updateFeatureChoiceAction = protectedFormAction({
  schema: featureChoiceSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await updateFeatureChoice(data)
      logger.info(`Feature updated: ${data.id}`)
      revalidatePath('/feature-choices')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed update attempt for featureChoice.`)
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

export const deleteFeatureChoiceServerFunction = protectedServerFunction({
  schema: deleteFeatureChoiceSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await deleteFeatureChoice(data.id)
      logger.info(`Feature deleted: ${data.id}`)
      revalidatePath('/feature-choices')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed delete attempt for featureChoice.`)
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
