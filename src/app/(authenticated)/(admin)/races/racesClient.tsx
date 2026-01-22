"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent} from "@/components/ui/card"
import { Plus } from "lucide-react"
import type { Race } from '@/generated/prisma/client'
import RaceForm from '@/app/(authenticated)/(admin)/races/raceForm'
import RaceCard from '@/app/(authenticated)/(admin)/races/raceCard'

export default function RacesClient({ races }: { races: Race[] }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingRace, setEditingRace] = useState<Race | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const handleAdd = () => {
    setEditingRace(null)
    setIsDialogOpen(true)
  }

  const handleEdit = (race: Race) => {
    setEditingRace(race)
    setIsDialogOpen(true)
  }

  const filteredRaces = races.filter(
    (race) =>
      race.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      race.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Races</h1>
        <p className="text-muted-foreground">Manage character races</p>
      </div>

      <div className="flex gap-4">
        <Input
          placeholder="Search races..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm"
        />
        <Button
          onClick={handleAdd}
          className="bg-[color:var(--color-fantasy-gold)] hover:bg-[color:var(--color-fantasy-bronze)] text-[color:var(--color-fantasy-wood)]"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Race
        </Button>
      </div>

      {filteredRaces.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">No races found</CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredRaces.map((race) => (
            <RaceCard key={race.id} race={race} editOnClick={() => handleEdit(race)}></RaceCard>
          ))}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>{editingRace ? "Edit Race" : "Create New Race"}</DialogTitle>
          </DialogHeader>
          <RaceForm race={editingRace} onComplete={() => setIsDialogOpen(false)}></RaceForm>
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
