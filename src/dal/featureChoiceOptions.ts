import 'server-only'
import {prismaClient} from './prismaClient'

export async function connectFeatureToFeatureChoice(
  featureId: string,
  featureChoiceId: string
): Promise<void> {
  await prismaClient.$transaction(async (tx) => {
    const feature = await tx.feature.findUnique({
      where: { id: featureId },
      select: { id: true },
    })

    if (!feature) {
      throw new Error('Feature not found')
    }
    const featureChoice = await tx.featureChoice.findUnique({
      where: { id: featureChoiceId },
      select: { id: true },
    })

    if (!featureChoice) {
      throw new Error('FeatureChoice not found')
    }

    await tx.featureChoiceOption.create({
      data: {
        feature: {
          connect: { id: featureId },
        },
        featureChoice: {
          connect: { id: featureChoiceId },
        },
      },
    })
  })
}
export async function disconnectFeatureFromFeatureChoice(
  featureId: string,
  featureChoiceId: string
): Promise<void> {
  await prismaClient.featureChoiceOption.delete({
    where: {
      featureChoiceId_featureId: {
        featureChoiceId,
        featureId,
      },
    },
  })
}