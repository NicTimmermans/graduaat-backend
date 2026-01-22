import 'server-only'
import {prismaClient} from './prismaClient'
import type {ClassFeature, Prisma} from '@/generated/prisma/client'

export type CreateClassFeatureParams = Prisma.ClassFeatureUncheckedCreateInput

export function createClassFeature({ ...classFeature}: CreateClassFeatureParams): Promise<ClassFeature> {
  return prismaClient.$transaction(async (tx) => {
    const cls = await tx.class.findUnique({
      where: { id: classFeature.classId },
      select: { id: true },
    })

    if (!cls) {
      throw new Error('Class not found')
    }
    const feature = await tx.feature.findUnique({
      where: { id: classFeature.featureId },
      select: { id: true },
    })

    if (!feature) {
      throw new Error('Feature not found')
    }

    return tx.classFeature.create({
      data: {
        obtainedAtLevel: classFeature.obtainedAtLevel,
        class: {
          connect: { id: classFeature.classId },
        },
        feature: {
          connect: { id: classFeature.featureId },
        },
      },
    });
  })
}

export type UpdateClassFeatureParams = Prisma.ClassFeatureUncheckedUpdateInput & {id: string;}

export function updateClassFeature({id, obtainedAtLevel}: UpdateClassFeatureParams): Promise<ClassFeature> {
  return prismaClient.$transaction(async (tx) => {

      const cf = await tx.classFeature.findUnique({
        where: { id: id },
        select: { id: true },
      })

      if (!cf) {
        throw new Error('classFeature not found')
      }

    return prismaClient.classFeature.update({
      where: { id },
      data: {
        obtainedAtLevel: obtainedAtLevel,
      },
    });
  })
}

export async function deleteClassFeature(id: string): Promise<void> {
  await prismaClient.classFeature.delete({where: {id}})
}

