import 'server-only'
import {prismaClient} from './prismaClient'
import type {Spell, Prisma} from '@/generated/prisma/client'

export type CreateSpellParams = Prisma.SpellUncheckedCreateInput


export function createSpell({ ...spell}: CreateSpellParams): Promise<Spell> {
  return prismaClient.spell.create({
    data: {
      ...spell,
    },
  })
}

export function getSpells(): Promise<Spell[]> {
  return prismaClient.spell.findMany()
}

export type UpdateSpellParams = Prisma.SpellUncheckedUpdateInput & {id: string;}

export function updateSpell({id, ...spell}: UpdateSpellParams): Promise<Spell> {
  return prismaClient.spell.update({where: {id}, data: spell})
}

export async function deleteSpell(id: string): Promise<void> {
  await prismaClient.spell.delete({where: {id}})
}

export function getAvailableSpellsForClass(classId: string): Promise<Spell[]> {
  return prismaClient.spell.findMany({
    where: {
      classSpells: {
        none: {
          classId,
        },
      },
    },
  })
}

export function getSpellsForClassAtLevel(classId: string, level: number): Promise<Spell[]> {
  return prismaClient.spell.findMany({
    where: {
      classSpells: {
        some: {
          classId,
          obtainedAtLevel: level,
        },
      },
    },
  })
}