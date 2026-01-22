import 'server-only'
import {prismaClient} from './prismaClient'
import type {FeatureChoice, Prisma} from '@/generated/prisma/client'
import type {FeatureChoiceWithOptions} from '@/models/featureChoices'

export type CreateFeatureChoiceParams = Prisma.FeatureChoiceUncheckedCreateInput


export function createFeatureChoice({ ...featureChoice}: CreateFeatureChoiceParams): Promise<FeatureChoice> {
  return prismaClient.featureChoice.create({
    data: {
      ...featureChoice,
    },
  })
}

export function getFeatureChoices(): Promise<FeatureChoice[]> {
  return prismaClient.featureChoice.findMany()
}

export function getFeatureChoice(id: string): Promise<FeatureChoiceWithOptions> {
  return prismaClient.featureChoice.findUniqueOrThrow({
    where: {id},
    include: {
      featureChoiceOptions: {
        include: {
          feature: true
        }
      }
    }
  })
}

export type UpdateFeatureChoiceParams = Prisma.FeatureChoiceUncheckedUpdateInput & {id: string;}

export function updateFeatureChoice({id, ...featureChoice}: UpdateFeatureChoiceParams): Promise<FeatureChoice> {
  return prismaClient.featureChoice.update({where: {id}, data: featureChoice})
}

export async function deleteFeatureChoice(id: string): Promise<void> {
  await prismaClient.featureChoice.delete({where: {id}})
}
export async function getAvailableFeatureChoicesForClass(classId: string): Promise<FeatureChoice[]> {
  return prismaClient.featureChoice.findMany({
    where: {
      classFeatureChoices: {
        none: {
          classId,
        },
      },
    },
  })
}
export function getFeatureChoicesForClassAtLevel(classId: string, level: number): Promise<FeatureChoiceWithOptions[]> {
  return prismaClient.featureChoice.findMany({
    where: {
      classFeatureChoices: {
        some: {
          classId,
          obtainedAtLevel: level,
        },
      },
    },
    include: {
      featureChoiceOptions: {
        include: {
          feature: true,
        }
      }
    }
  })
}