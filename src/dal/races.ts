import 'server-only'
import {prismaClient} from './prismaClient'
import type {Race, Prisma} from '@/generated/prisma/client'

export type CreateRaceParams = Prisma.RaceUncheckedCreateInput


export function createRace({ ...race}: CreateRaceParams): Promise<Race> {
  return prismaClient.race.create({
    data: {
      ...race,
    },
  })
}

export function getRaces(): Promise<Race[]> {
  return prismaClient.race.findMany()
}

export type UpdateRaceParams = Prisma.RaceUncheckedUpdateInput & {id: string;}

export function updateRace({id, ...race}: UpdateRaceParams): Promise<Race> {
  return prismaClient.race.update({where: {id}, data: race})
}

export async function deleteRace(id: string): Promise<void> {
  await prismaClient.race.delete({where: {id}})
}

