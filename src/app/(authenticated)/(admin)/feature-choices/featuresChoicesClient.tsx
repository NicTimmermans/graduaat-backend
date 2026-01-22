"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {Card, CardContent} from '@/components/ui/card'
import {Plus} from 'lucide-react'
import type { FeatureChoice } from '@/generated/prisma/client'
import FeatureChoiceCard from '@/app/(authenticated)/(admin)/feature-choices/featureChoiceCard'
import FeatureChoiceForm from '@/app/(authenticated)/(admin)/feature-choices/featureChoiceForm'

export default function FeatureChoicesClient({ featureChoices }: { featureChoices: FeatureChoice[] }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingFeatureChoice, setEditingFeatureChoice] = useState<FeatureChoice | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const handleAdd = () => {
    setEditingFeatureChoice(null)
    setIsDialogOpen(true)
  }

  const handleEdit = (featureChoice: FeatureChoice) => {
    setEditingFeatureChoice(featureChoice)
    setIsDialogOpen(true)
  }

  const filteredFeatureChoices = featureChoices.filter(
    (featureChoice) =>
      featureChoice.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      featureChoice.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Feature Choices</h1>
        <p className="text-muted-foreground">Manage feature choice groups</p>
      </div>

      <div className="flex gap-4">
        <Input
          placeholder="Search feature choices..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm"
        />
        <Button
          onClick={handleAdd}
          className="bg-[color:var(--color-fantasy-gold)] hover:bg-[color:var(--color-fantasy-bronze)] text-[color:var(--color-fantasy-wood)]"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Feature Choice
        </Button>
      </div>

      {filteredFeatureChoices.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">No feature choices found</CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredFeatureChoices.map((featureChoice) => {
            return (
              <FeatureChoiceCard key={featureChoice.id} featureChoice={featureChoice} editOnClick={() => handleEdit(featureChoice)} />
            )
          })}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>{editingFeatureChoice ? "Edit Feature Choice" : "Create New Feature Choice"}</DialogTitle>
          </DialogHeader>
            <FeatureChoiceForm featureChoice={editingFeatureChoice} onComplete={() => setIsDialogOpen(false)}/>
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
