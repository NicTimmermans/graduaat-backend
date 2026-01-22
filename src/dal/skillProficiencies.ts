import 'server-only'
import {prismaClient} from './prismaClient'
import type {Prisma, SkillProficiency} from '@/generated/prisma/client'

export type CreateSkillProficiencyParams = Prisma.SkillProficiencyUncheckedCreateInput

export function createSkillProficiency({ ...skillProficiency}: CreateSkillProficiencyParams): Promise<SkillProficiency> {
  return prismaClient.$transaction(async (tx) => {
    const character = await tx.character.findUnique({
      where: { id: skillProficiency.characterId },
      select: { id: true },
    })

    if (!character) {
      throw new Error('Character not found')
    }
    const skill = await tx.skill.findUnique({
      where: { id: skillProficiency.skillId },
      select: { id: true },
    })

    if (!skill) {
      throw new Error('Skill not found')
    }

    return tx.skillProficiency.create({
      data: {
        isExpertise: skillProficiency.isExpertise,
        character: {
          connect: { id: skillProficiency.characterId },
        },
        skill: {
          connect: { id: skillProficiency.skillId },
        },
      },
    });
  })
}

export type UpdateSkillProficiencyParams = Prisma.SkillProficiencyUncheckedUpdateInput & {id: string;}

export function updateSkillProficiency({id, isExpertise}: UpdateSkillProficiencyParams): Promise<SkillProficiency> {
  return prismaClient.$transaction(async (tx) => {

    const sp = await tx.skillProficiency.findUnique({
      where: { id: id },
      select: { id: true },
    })

    if (!sp) {
      throw new Error('skillProficiency not found')
    }

    return prismaClient.skillProficiency.update({
      where: { id },
      data: {
        isExpertise: isExpertise,
      },
    });
  })
}

export async function deleteSkillProficiency(id: string): Promise<void> {
  await prismaClient.skillProficiency.delete({where: {id}})
}