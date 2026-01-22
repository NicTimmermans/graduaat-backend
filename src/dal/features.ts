import 'server-only'
import {prismaClient} from './prismaClient'
import type {Feature, Prisma} from '@/generated/prisma/client'

export type CreateFeatureParams = Prisma.FeatureUncheckedCreateInput


export function createFeature({ ...feature}: CreateFeatureParams): Promise<Feature> {
  return prismaClient.feature.create({
    data: {
      ...feature,
    },
  })
}

export function getFeatures(choiceOptions: boolean = false): Promise<Feature[]> {
  return prismaClient.feature.findMany({
    where: choiceOptions
      ? { allowChoiceOption: true }
      : undefined
  })
}

export function getFeatureIdsOfCharacter(characterId: string): Promise<{id: string}[]> {
  return prismaClient.feature.findMany({
    where: {
      characterFeatureDecisions: {
        some: {
          characterId: characterId,
        }
      }
    },
    select: {id: true}
  })
}

export type UpdateFeatureParams = Prisma.FeatureUncheckedUpdateInput & {id: string;}

export function updateFeature({id, ...feature}: UpdateFeatureParams): Promise<Feature> {
  return prismaClient.feature.update({where: {id}, data: feature})
}

export async function deleteFeature(id: string): Promise<void> {
  await prismaClient.feature.delete({where: {id}})
}

export async function getAvailableFeaturesForFeatureChoice(featureChoiceId: string): Promise<Feature[]> {
  return prismaClient.feature.findMany({
    where: {
      allowChoiceOption: true,
      featureChoiceOptions: {
        none: {
          featureChoiceId,
        },
      },
    },
  })
}
export async function getAvailableFeaturesForClass(classId: string): Promise<Feature[]> {
  return prismaClient.feature.findMany({
    where: {
      classFeatures: {
        none: {
          classId,
        },
      },
    },
  })
}
export function getFeaturesForClassAtLevel(classId: string, level: number): Promise<Feature[]> {
  return prismaClient.feature.findMany({
    where: {
      classFeatures: {
        some: {
          classId,
          obtainedAtLevel: level,
        },
      },
    },
  })
}