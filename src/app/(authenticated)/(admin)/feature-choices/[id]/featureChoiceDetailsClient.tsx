"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import type { Route } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft} from "lucide-react"
import {useToast} from '@/hooks/use-toast'
import type {Feature} from '@/generated/prisma/client'
import type {FeatureChoiceWithOptions} from '@/models/featureChoices'
import {connectFeatureChoiceOptionServerFunction, disconnectFeatureChoiceOptionServerFunction} from '@/serverFunctions/featureChoiceOptions'
import FeatureOptionCard from '@/app/(authenticated)/(admin)/feature-choices/[id]/featureOptionCard'
import {Input} from '@/components/ui/input'

export default function FeatureChoiceDetailsClient({ featureChoice, availableFeatureChoiceOptions }: { featureChoice: FeatureChoiceWithOptions, availableFeatureChoiceOptions: Feature[] }) {
  const { toast } = useToast()
  const [searchQueryFeatureChoiceOptions, setSearchQueryFeatureChoiceOptions] = useState("")
  const [searchQueryAvailableFeatureChoiceOptions, setSearchQueryAvailableFeatureChoiceOptions] = useState("")

  const handleConnectFeature = async (feature: Feature) => {
    await connectFeatureChoiceOptionServerFunction({ featureId: feature.id, featureChoiceId: featureChoice.id })

    toast({
      title: "Feature option added",
      description: `${feature.name} has been added to ${featureChoice.name}.`,
    })
  }
  const handleDisconnectFeature = async (feature: Feature) => {
    await disconnectFeatureChoiceOptionServerFunction({ featureId: feature.id, featureChoiceId: featureChoice.id })

    toast({
      title: "Feature option removed",
      description: `${feature.name} has been removed from ${featureChoice.name}.`,
    })
  }
  const filteredFeatureChoiceOptions = featureChoice.featureChoiceOptions.filter(
    (option) =>
      option.feature.name.toLowerCase().includes(searchQueryFeatureChoiceOptions.toLowerCase()) ||
      option.feature.description.toLowerCase().includes(searchQueryFeatureChoiceOptions.toLowerCase()),
  )
  const filteredAvailableFeatureChoiceOptions = availableFeatureChoiceOptions.filter(
    (feature) =>
      feature.name.toLowerCase().includes(searchQueryAvailableFeatureChoiceOptions.toLowerCase()) ||
      feature.description.toLowerCase().includes(searchQueryAvailableFeatureChoiceOptions.toLowerCase()),
  )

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

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href={'/feature-choices' as Route}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{featureChoice.name}</h1>
          <p className="text-muted-foreground">{featureChoice.description}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Available Options</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{featureChoice.featureChoiceOptions.length} features</p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Features in this Feature Choice</h2>
            <div className="flex gap-4">
              <Input
                placeholder="Search option..."
                value={searchQueryFeatureChoiceOptions}
                onChange={(e) => setSearchQueryFeatureChoiceOptions(e.target.value)}
                className="max-w-sm"
              />
            </div>
            {filteredFeatureChoiceOptions.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  No features in this choice group yet
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {filteredFeatureChoiceOptions.map(option => (
                  <FeatureOptionCard key={option.featureId} feature={option.feature} removeIcon={true} buttonOnClick={() => handleDisconnectFeature(option.feature)} />
                ))}
              </div>
            )}
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Available options</h2>
            <div className="flex gap-4">
              <Input
                placeholder="Search option..."
                value={searchQueryAvailableFeatureChoiceOptions}
                onChange={(e) => setSearchQueryAvailableFeatureChoiceOptions(e.target.value)}
                className="max-w-sm"
              />
            </div>
            {filteredAvailableFeatureChoiceOptions.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center text-muted-foreground">
                  No options available
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {filteredAvailableFeatureChoiceOptions.map(feature => (
                  <FeatureOptionCard key={feature.id} feature={feature} removeIcon={false} buttonOnClick={() => handleConnectFeature(feature)} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
