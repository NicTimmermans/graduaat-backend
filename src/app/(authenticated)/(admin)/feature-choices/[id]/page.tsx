import {getFeatureChoice} from '@/dal/featureChoices'
import {getAvailableFeaturesForFeatureChoice} from '@/dal/features'
import FeatureChoiceDetailsClient from '@/app/(authenticated)/(admin)/feature-choices/[id]/featureChoiceDetailsClient'
import Link from 'next/link'
import type {Route} from 'next'
import {Button} from '@/components/ui/button'
import type React from 'react'

export default async function FeatureChoiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const featureChoiceId = await params
  const featureChoice = await getFeatureChoice(featureChoiceId.id)

  if (!featureChoice) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-2">Feature Choice not found</h2>
        <Link href={'/feature-choices' as Route}>
          <Button variant="link">Back to Feature Choices</Button>
        </Link>
      </div>
    )
  }
  else {
    const availableFeatureChoiceOptions = await getAvailableFeaturesForFeatureChoice(featureChoiceId.id)
    
    return <FeatureChoiceDetailsClient featureChoice={featureChoice} availableFeatureChoiceOptions={availableFeatureChoiceOptions} />
  }
}