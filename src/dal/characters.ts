import 'server-only'
import {prismaClient} from './prismaClient'
import type {Character, Prisma} from '@/generated/prisma/client'
import type {CharacterAtLevel, CharacterWithRace, FullCharacter} from '@/models/characters'

export type CreateCharacterParams = Prisma.CharacterUncheckedCreateInput


export function createCharacter({userId, raceId, ...character}: CreateCharacterParams): Promise<Character> {
  return prismaClient.$transaction(async (tx) => {
    const race = await tx.race.findUnique({
      where: { id: raceId },
      select: { id: true },
    })

    if (!race) {
      throw new Error('Race not found')
    }

    return tx.character.create({
      data: {
        ...character,
        user: {
          connect: { id: userId},
        },
        race: {
          connect: { id: raceId },
        },
      },
    })
  })
}

export async function getAllCharactersWithRaceForCurrentUser(userId: string): Promise<CharacterWithRace[]> {
  return prismaClient.character.findMany({
    where: {
      userId: userId,
    },
    include: {
      race: true,
    },
  });
}
export async function getAllCharactersForUser(userId: string): Promise<Character[]> {
  return prismaClient.character.findMany({
    where: {
      userId,
    },
    include: {
      race: true,
      characterClasses: {
        include: {
          class: true,
        },
      },
    },
  });
}

export async function getFullCharacterForUser(id: string, userId: string): Promise<FullCharacter | null> {
  return prismaClient.character.findUnique({
    where: {
      id,
      userId: userId,
    },
    include: {
      race: true,
      skillProficiencies: {
        include: {
          skill: true,
        },
      },
      characterClasses: {
        include: {
          class: true,
        },
      },
    },
  });
}

export async function getCharacterForUserAtLevel(id: string, userId: string, level: number): Promise<CharacterAtLevel | null> {
  return prismaClient.character.findUnique({
    where: {
      id,
      userId: userId,
    },
    include: {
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
                where: {
                  obtainedAtLevel: {
                    lte: level,
                  },
                },
                include: {
                  spell: true
                }
              },
              classFeatures: {
                where: {
                  obtainedAtLevel: {
                    lte: level,
                  },
                },
                include: {
                  feature: true
                }
              },
              classFeatureChoices: {
                where: {
                  obtainedAtLevel: {
                    lte: level,
                  },
                },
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
    },
  });
}

export type UpdateCharacterParams = Prisma.CharacterUncheckedUpdateInput & {id: string;}

export function updateCharacter({id, ...characterData}: UpdateCharacterParams): Promise<Character> {
  return prismaClient.$transaction(async (tx) => {
    const character = await tx.character.findFirst({
      where: {
        id: id,
      },
      select: { id: true, raceId: true },
    })

    if (!character) {
      throw new Error('Character not found')
    }

    if (characterData.raceId !== character.raceId)
    {
      const race = await tx.race.findFirst({
        where: {
          id: characterData.raceId as string,
        },
        select: { id: true},
      })

      if (!race) {
        throw new Error('Race not found');
      }
    }

    return tx.character.update({
      where: { id: id },
      data: {
        ...characterData,
        raceId: characterData.raceId,
      },
    })
  })
}

export async function deleteCharacter(id: string): Promise<void> {
  await prismaClient.character.delete({where: {id}})
}