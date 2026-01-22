import { z } from 'zod'
import { genericSchema } from '@/schemas/genericSchemas'

export const spellSchema = genericSchema.extend({
  spellLevel: z.preprocess(x => (Number(x)), z.number().int().min(0).max(9)),
  magicSchool: z.enum([
    'Abjuration',
    'Conjuration',
    'Divination',
    'Enchantment',
    'Evocation',
    'Illusion',
    'Necromancy',
    'Transmutation',
  ]),
  actionEconomy: z.enum([
    'FreeAction',
    'Action',
    'BonusAction',
    'ActionBonusAction',
    'Reaction',
    'Passive',
  ]),
})

export const createSpellSchema = spellSchema.omit({ id: true })
export const deleteSpellSchema = spellSchema.pick({ id: true })
