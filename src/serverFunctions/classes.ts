'use server'

import { revalidatePath } from 'next/cache'
import {protectedFormAction, protectedServerFunction} from '@/lib/serverFunctions'
import {
  connectSubclassToClass,
  disconnectSubclassFromClass,
  createClass,
  updateClass,
  deleteClass,
  type CreateClassParams,
} from '@/dal/classes'
import {
  classSchema,
  connectClassToSubclassSchema,
  createClassSchema,
  deleteClassSchema,
  disconnectClassToSubclassSchema,
} from '@/schemas/classSchemas'

export const createClassAction = protectedFormAction({
  schema: createClassSchema,
  serverFn: async ({ data, logger }) => {
    try {
      const cls = await createClass(data as CreateClassParams)
      logger.info(`Class created: ${cls.id}`)
      revalidatePath('/classes')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed create attempt for class.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Create class action',
})

export const updateClassAction = protectedFormAction({
  schema: classSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await updateClass(data)
      logger.info(`Class updated: ${data.id}`)
      revalidatePath('/classes')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed update attempt for class.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Update class action',
})

export const deleteClassServerFunction = protectedServerFunction({
  schema: deleteClassSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await deleteClass(data.id)
      logger.info(`Class deleted: ${data.id}`)
      revalidatePath('/classes')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed delete attempt for class.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Delete class action',
})
export const connectSubclassToClassServerFunction = protectedServerFunction({
  schema: connectClassToSubclassSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await connectSubclassToClass(data.superClassId, data.id)
      logger.info(`Subclass ${data.id} added to class ${data.superClassId}`)
      revalidatePath(`/classes/${data.superClassId}`)
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed connect attempt for class and subclass`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Connect subclass to class',
})

export const disconnectSubclassFromClassServerFunction = protectedServerFunction({
  schema: disconnectClassToSubclassSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await disconnectSubclassFromClass(data.id)
      logger.info(`Subclass ${data.id} disconnected from class ${data.superClassId}`)
      revalidatePath(`/classes/${data.superClassId}`)
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed disconnect attempt for class and subclass.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Disconnect subclass',
})
