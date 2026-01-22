import { getFeatures } from '@/dal/features'
import FeaturesClient from '@/app/(authenticated)/(admin)/features/featuresClient'

export default async function FeaturesPage() {
  const features = await getFeatures()

  return <FeaturesClient features={features} />
}