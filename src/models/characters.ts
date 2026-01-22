import type {Prisma} from '@/generated/prisma/client'

export const CharacterWithRaceInclude = {
  race: true,
} satisfies Prisma.CharacterInclude

export type CharacterWithRace = Prisma.CharacterGetPayload<{include: typeof CharacterWithRaceInclude}>

export const FullCharacterInclude = {
  race: true,
  skillProficiencies: {
    include: {
      skill: true
    }
  },
  characterClasses: {
    include: {
      class: true
    }
  }
} satisfies Prisma.CharacterInclude

export type FullCharacter = Prisma.CharacterGetPayload<{include: typeof FullCharacterInclude}>

export const CharacterAtLevelInclude = {
  race: true,
  skillProficiencies: {
    include: {
      skill: true
    }
  },
  featureDecisions: {
    include: {
      feature: true
    }
  },
  characterClasses: {
    include: {
      class: {
        include: {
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
              featureChoice: {
                include: {
                  featureChoiceOptions: {
                    include: {
                      feature: true
                    }
                  }
                }
              }
            }
          },
        }
      }
    }
  }
} satisfies Prisma.CharacterInclude

export type CharacterAtLevel = Prisma.CharacterGetPayload<{include: typeof CharacterAtLevelInclude}>