import 'server-only'
import {prismaClient} from './prismaClient'
import type {Skill, Prisma} from '@/generated/prisma/client'

export type CreateSkillParams = Prisma.SkillUncheckedCreateInput


export function createSkill({ ...skill}: CreateSkillParams): Promise<Skill> {
  return prismaClient.skill.create({
    data: {
      ...skill,
    },
  })
}

export function getSkills(): Promise<Skill[]> {
  return prismaClient.skill.findMany()
}

export type UpdateSkillParams = Prisma.SkillUncheckedUpdateInput & {id: string;}

export function updateSkill({id, ...skill}: UpdateSkillParams): Promise<Skill> {
  return prismaClient.skill.update({where: {id}, data: skill})
}

export async function deleteSkill(id: string): Promise<void> {
  await prismaClient.skill.delete({where: {id}})
}
export function getAvailableSkillsForCharacter(characterId: string): Promise<Skill[]> {
  return prismaClient.skill.findMany({
    where: {
      skillProficiencies: {
        none: {
          characterId,
        },
      },
    },
  })
}

