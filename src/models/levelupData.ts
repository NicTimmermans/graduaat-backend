import type {Spell, Feature} from '@/generated/prisma/client'
import type {FeatureChoiceWithOptions} from '@/models/featureChoices'


export type LevelupData = {
  spells: Spell[]
  features: Feature[]
  featureChoices: FeatureChoiceWithOptions[]
}