'use server'

import { revalidatePath } from 'next/cache'
import { protectedServerFunction } from '@/lib/serverFunctions'
import {connectFeatureToFeatureChoice, disconnectFeatureFromFeatureChoice} from '@/dal/featureChoiceOptions'
import {
  featureChoiceOptionNoIdSchema,
} from '@/schemas/featureChoiceOptionSchemas'

export const connectFeatureChoiceOptionServerFunction = protectedServerFunction({
  schema: featureChoiceOptionNoIdSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await connectFeatureToFeatureChoice(data.featureId, data.featureChoiceId)
      logger.info(`Feature ${data.featureId} added to choice ${data.featureChoiceId}`)
      revalidatePath(`/feature-choices/${data.featureChoiceId}`)
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed connect attempt for featureChoice and featureOption.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Connect feature choice option',
})

export const disconnectFeatureChoiceOptionServerFunction = protectedServerFunction({
  schema: featureChoiceOptionNoIdSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await disconnectFeatureFromFeatureChoice(data.featureId, data.featureChoiceId)
      logger.info(`Feature ${data.featureId} removed from choice ${data.featureChoiceId}`)
      revalidatePath(`/feature-choices/${data.featureChoiceId}`)
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed disconnect attempt for featureChoice and featureOption.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Disconnect feature choice option',
})
