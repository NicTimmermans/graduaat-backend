import { getFeatureChoices } from '@/dal/featureChoices'
import FeatureChoicesClient from '@/app/(authenticated)/(admin)/feature-choices/featuresChoicesClient'

export default async function FeatureChoicesPage() {
  const featureChoices = await getFeatureChoices()

  return <FeatureChoicesClient featureChoices={featureChoices} />
}