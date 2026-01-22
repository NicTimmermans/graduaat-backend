import 'server-only'
import {prismaClient} from './prismaClient'
import type {Class, Prisma} from '@/generated/prisma/client'
import type {FullClass} from '@/models/classes'

export type CreateClassParams = Prisma.ClassUncheckedCreateInput


export function createClass({ ...classData}: CreateClassParams): Promise<Class> {
  return prismaClient.$transaction(async (tx) => {
    if (classData.superClassId) {
      const superClass = await tx.class.findUnique({
        where: { id: classData.superClassId },
        select: { id: true },
      })

      if (!superClass) {
        throw new Error('Super class not found')
      }
    }

    return tx.class.create({
      data: {
        ...classData,
        ...(classData.superClassId !== undefined && {
          superClassId: classData.superClassId,
        }),
      },
    })
  })
}

export function getClasses(): Promise<Class[]> {
  return prismaClient.class.findMany()
}

export function getClassIdsOfCharacter(characterId: string): Promise<{id: string}[]> {
  return prismaClient.class.findMany({
    where: {
      characterClasses: {
        some: {
          characterId: characterId,
        }
      }
    },
    select: { id: true },
  })
}

export function getAvailableSubclasses(id: string): Promise<Class[]> {
  return prismaClient.class.findMany({
    where: {
      id: {
        not: id,
      },
      superClassId: null,
      subClasses: {
        none: {},
      },
    }
  })
}
export function getClass(id: string): Promise<Class> {
  return prismaClient.class.findUniqueOrThrow({
    where: {id}
  })
}
export function getFullClass(id: string): Promise<FullClass> {
  return prismaClient.class.findUniqueOrThrow({
    where: {id},
    include: {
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
    }
  })
}

export type UpdateClassParams = Prisma.ClassUncheckedUpdateInput & {id: string;}

export function updateClass({id, ...classData}: UpdateClassParams): Promise<Class> {
  return prismaClient.$transaction(async (tx) => {
    if (classData.superClassId) {
      const superClass = await tx.class.findUnique({
        where: { id: classData.superClassId as string},
        select: { id: true },
      })

      if (!superClass) {
        throw new Error('Super class not found')
      }
    }

    return tx.class.update({
      where: { id: id },
      data: {
        ...classData,
        ...(classData.superClassId !== undefined && {
          superClassId: classData.superClassId,
        }),
      },
    })
  })
}

export async function deleteClass(id: string): Promise<void> {
  await prismaClient.class.delete({where: {id}})
}

export function getAvailableClassesForCharacter(characterId: string, classes: Class[]): Promise<Class[]> {
  const mainClassIds: string[] = classes.filter((c: Class) => c.superClassId === null).map((c: Class) => c.id)
  return prismaClient.class.findMany({
    where: {
      OR: [
        {superClassId: null},
        {superClassId: {in: mainClassIds}},
      ],
      characterClasses: {
        none: {
          characterId,
        },
      },
    },
  })
}
export async function connectSubclassToClass(classId: string, subclassId: string): Promise<void> {
  const superClass = await prismaClient.class.findUnique({
    where: { id: classId},
    select: { id: true },
    })

    if (!superClass) {
      throw new Error('Super class not found')
    }

  await prismaClient.class.update({
    where: { id: subclassId },
    data: {
      superClassId: classId
    },
  })
}

export async function disconnectSubclassFromClass(subclassId: string): Promise<void> {
  await prismaClient.class.update({
    where: { id: subclassId },
    data: {
      superClassId: null
    },
  })
}
export  async function getMainClasses(): Promise<Class[]> {
  return prismaClient.class.findMany({
    where: {
      superClassId: null,
    }
  })
}
export  async function getSubClassesOfClass(superClassId: string): Promise<Class[]> {
  return prismaClient.class.findMany({
    where: {
      superClassId: superClassId,
    }
  })
}