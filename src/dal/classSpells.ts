import 'server-only'
import {prismaClient} from './prismaClient'
import type {ClassSpell, Prisma} from '@/generated/prisma/client'

export type CreateClassSpellParams = Prisma.ClassSpellUncheckedCreateInput


export function createClassSpell({ ...classSpell}: CreateClassSpellParams): Promise<ClassSpell> {
  return prismaClient.$transaction(async (tx) => {
    const cls = await tx.class.findUnique({
      where: { id: classSpell.classId },
      select: { id: true },
    })

    if (!cls) {
      throw new Error('Class not found')
    }
    const spell = await tx.spell.findUnique({
      where: { id: classSpell.spellId },
      select: { id: true },
    })

    if (!spell) {
      throw new Error('Spell not found')
    }

    return tx.classSpell.create({
      data: {
        obtainedAtLevel: classSpell.obtainedAtLevel,
        class: {
          connect: { id: classSpell.classId },
        },
        spell: {
          connect: { id: classSpell.spellId },
        },
      },
    });
  })
}

export type UpdateClassSpellParams = Prisma.ClassSpellUncheckedUpdateInput & {id: string;}

export function updateClassSpell({id, obtainedAtLevel}: UpdateClassSpellParams): Promise<ClassSpell> {
  return prismaClient.$transaction(async (tx) => {

    const cs = await tx.classSpell.findUnique({
      where: { id: id },
      select: { id: true },
    })

    if (!cs) {
      throw new Error('classSpell not found')
    }

    return prismaClient.classSpell.update({
      where: { id },
      data: {
        obtainedAtLevel: obtainedAtLevel,
      },
    });
  })
}

export async function deleteClassSpell(id: string): Promise<void> {
  await prismaClient.classSpell.delete({where: {id}})
}

