import type {Prisma} from '@/generated/prisma/client'

export const FullClassInclude = {
  subClasses: true,
  classSpells: {
    include: {
      spell: true
    }
  },
  classFeatures: {
    include: {
      feature: true
    }
  },
  classFeatureChoices: {
    include: {
      featureChoice: true
    }
  },
} satisfies Prisma.ClassInclude

export type FullClass = Prisma.ClassGetPayload<{include: typeof FullClassInclude}>