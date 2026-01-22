import 'server-only'
import {prismaClient} from './prismaClient'

export async function connectCharacterClass(characterId: string, classId: string): Promise<void> {
  await prismaClient.characterClass.create({
    data: {
      character: {
        connect: { id: characterId },
      },
      class: {
        connect: { id: classId },
      },
    },
  })
}
export async function disconnectCharacterClass(characterId: string, classId: string): Promise<void> {
  await prismaClient.characterClass.delete({
    where: {
      characterId_classId: {
        characterId,
        classId,
      },
    },
  });
}
export async function connectManyCharacterClasses(characterId: string, classIds: string[]): Promise<void> {
  await prismaClient.characterClass.createMany({
    data: classIds.map((classId) => ({
      characterId,
      classId,
    })),
  })
}

export async function disconnectManyCharacterClasses(characterId: string, classIds: string[]): Promise<void> {
  await prismaClient.characterClass.deleteMany({
    where: {
      characterId,
      classId: {
        in: classIds,
      },
    },
  })
}