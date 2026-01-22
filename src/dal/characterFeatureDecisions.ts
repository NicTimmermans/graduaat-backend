import {prismaClient} from '@/dal/prismaClient'

export async function connectManyCharacterFeatureDecisions(characterId: string, featureIds: string[]): Promise<void> {
  await prismaClient.characterFeatureDecision.createMany({
    data: featureIds.map((featureId) => ({
      characterId,
      featureId,
    })),
  })
}

export async function disconnectManyCharacterFeatureDecisions(characterId: string, featureIds: string[]): Promise<void> {
  await prismaClient.characterFeatureDecision.deleteMany({
    where: {
      characterId,
      featureId: {
        in: featureIds,
      },
    },
  })
}