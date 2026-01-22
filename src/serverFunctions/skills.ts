'use server'

import { revalidatePath } from 'next/cache'
import { protectedFormAction, protectedServerFunction } from '@/lib/serverFunctions'
import { createSkill, updateSkill, deleteSkill } from '@/dal/skills'
import { skillSchema, createSkillSchema, deleteSkillSchema } from '@/schemas/skillSchemas'

export const createSkillAction = protectedFormAction({
  schema: createSkillSchema,
  serverFn: async ({ data, logger }) => {
    try {
      const skill = await createSkill(data)
      logger.info(`New skill created: ${skill.id}`)
      revalidatePath('/skills')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed create attempt for skill.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Create skill action',
})

export const updateSkillAction = protectedFormAction({
  schema: skillSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await updateSkill(data)
      logger.info(`Skill updated: ${data.id}`)
      revalidatePath('/skills')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed update attempt for skill.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Update skill action',
})

export const deleteSkillServerFunction = protectedServerFunction({
  schema: deleteSkillSchema,
  serverFn: async ({ data, logger }) => {
    try {
      await deleteSkill(data.id)
      logger.info(`Skill deleted: ${data.id}`)
      revalidatePath('/skills')
    }
    catch (error)
    {
      let errorMessage = 'Unknown error occurred';

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      logger.warn(`Failed delete attempt for skill.`)
      return {
        success: false,
        errors: {
          errors: [errorMessage],
        },
      }
    }
  },
  functionName: 'Delete skill action',
})
