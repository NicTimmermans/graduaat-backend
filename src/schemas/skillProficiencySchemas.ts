import { z } from 'zod'

export const skillProficiencySchema = z.object({
  id: z.uuid(),
  characterId: z.uuid(),
  skillId: z.uuid(),
  isExpertise: z.preprocess(x => (Boolean(x)), z.boolean()),
})

export const createSkillProficiencySchema = skillProficiencySchema.omit({ id: true })
export const updateSkillProficiencySchema = skillProficiencySchema.omit({ skillId: true })
export const deleteSkillProficiencySchema = skillProficiencySchema.pick({ id: true })
