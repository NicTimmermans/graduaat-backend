import 'server-only'
import {prismaClient} from './prismaClient'
import type {ClassFeatureChoice, Prisma} from '@/generated/prisma/client'

export type CreateClassFeatureChoiceParams = Prisma.ClassFeatureChoiceUncheckedCreateInput


export function createClassFeatureChoice({ ...classFeatureChoice}: CreateClassFeatureChoiceParams): Promise<ClassFeatureChoice> {
  return prismaClient.$transaction(async (tx) => {
    const cls = await tx.class.findUnique({
      where: { id: classFeatureChoice.classId },
      select: { id: true },
    })

    if (!cls) {
      throw new Error('Class not found')
    }
    const featureChoice = await tx.featureChoice.findUnique({
      where: { id: classFeatureChoice.featureChoiceId },
      select: { id: true },
    })

    if (!featureChoice) {
      throw new Error('FeatureChoice not found')
    }

    return tx.classFeatureChoice.create({
      data: {
        obtainedAtLevel: classFeatureChoice.obtainedAtLevel,
        class: {
          connect: { id: classFeatureChoice.classId },
        },
        featureChoice: {
          connect: { id: classFeatureChoice.featureChoiceId },
        },
      },
    });
  })
}

export type UpdateClassFeatureChoiceParams = Prisma.ClassFeatureChoiceUncheckedUpdateInput & {id: string;}

export function updateClassFeatureChoice({id, obtainedAtLevel}: UpdateClassFeatureChoiceParams): Promise<ClassFeatureChoice> {
  return prismaClient.$transaction(async (tx) => {

    const cfc = await tx.classFeatureChoice.findUnique({
      where: { id: id },
      select: { id: true },
    })

    if (!cfc) {
      throw new Error('classFeatureChoice not found')
    }

    return prismaClient.classFeatureChoice.update({
      where: { id },
      data: {
        obtainedAtLevel: obtainedAtLevel,
      },
    });
  })
}

export async function deleteClassFeatureChoice(id: string): Promise<void> {
  await prismaClient.classFeatureChoice.delete({where: {id}})
}

