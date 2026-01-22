"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {Card, CardContent} from '@/components/ui/card'
import {Plus} from 'lucide-react'
import type { Feature } from '@/generated/prisma/client'
import FeatureCard from '@/app/(authenticated)/(admin)/features/featureCard'
import FeatureForm from '@/app/(authenticated)/(admin)/features/featureForm'

export default function FeaturesClient({ features }: { features: Feature[] }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingFeature, setEditingFeature] = useState<Feature | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const handleAdd = () => {
    setEditingFeature(null)
    setIsDialogOpen(true)
  }

  const handleEdit = (feature: Feature) => {
    setEditingFeature(feature)
    setIsDialogOpen(true)
  }

  const filteredFeatures = features.filter(
    (feature) =>
      feature.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      feature.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Features</h1>
        <p className="text-muted-foreground">Manage class features and abilities</p>
      </div>

      <div className="flex gap-4">
        <Input
          placeholder="Search features..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm"
        />
        <Button
          onClick={handleAdd}
          className="bg-[color:var(--color-fantasy-gold)] hover:bg-[color:var(--color-fantasy-bronze)] text-[color:var(--color-fantasy-wood)]"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Feature
        </Button>
      </div>

      {filteredFeatures.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">No features found</CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredFeatures.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} editOnClick={() => handleEdit(feature)}/>
          ))}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>{editingFeature ? "Edit Feature" : "Create New Feature"}</DialogTitle>
          </DialogHeader>
          <FeatureForm feature={editingFeature} onComplete={() => setIsDialogOpen(false)}/>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
