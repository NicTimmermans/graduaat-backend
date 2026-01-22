import type {Prisma} from '@/generated/prisma/client'

export const FeatureChoiceWithOptionsInclude = {
  featureChoiceOptions: {
    include: {
      feature: true
    }
  },
} satisfies Prisma.FeatureChoiceInclude

export type FeatureChoiceWithOptions = Prisma.FeatureChoiceGetPayload<{include: typeof FeatureChoiceWithOptionsInclude}>