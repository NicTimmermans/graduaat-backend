"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {Plus, Swords} from 'lucide-react'
import {EmptyState} from '@/components/v0/empty-state'
import CharacterCard from '@/app/(authenticated)/characters/characterCard'
import CharacterForm from '@/app/(authenticated)/characters/characterForm'
import type {CharacterWithRace} from '@/models/characters'
import {Input} from '@/components/ui/input'
import type {Race} from '@/generated/prisma/client'

export default function CharactersClient({ characters, races }: { characters: CharacterWithRace[], races: Race[] }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingCharacter, setEditingCharacter] = useState<CharacterWithRace | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const handleAdd = () => {
    setEditingCharacter(null)
    setIsDialogOpen(true)
  }

  const handleEdit = (character: CharacterWithRace) => {
    setEditingCharacter(character)
    setIsDialogOpen(true)
  }

  const filteredCharacters = characters.filter(
    (character) =>
      character.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      character.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Characters</h1>
        <p className="text-muted-foreground">Manage your player characters</p>
      </div>

      <div className="flex gap-4">
        <Input
          placeholder="Search classes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm"
        />
        <Button
          onClick={handleAdd}
          className="bg-[color:var(--color-fantasy-gold)] hover:bg-[color:var(--color-fantasy-bronze)] text-[color:var(--color-fantasy-wood)]"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Character
        </Button>
      </div>

      {filteredCharacters.length === 0 ? (
        <EmptyState
          icon={Swords}
          title="No characters created yet"
          description="Click the button above to create your first character."
          action={{
            label: "Create Character",
            onClick: handleAdd,
          }}
        />
      ) : (
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCharacters.map((character) => {
            return (
              <CharacterCard key={character.id} character={character} editOnClick={() => handleEdit(character)}/>
            )
          })}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>{editingCharacter ? "Edit Character" : "Create New Character"}</DialogTitle>
          </DialogHeader>
            <CharacterForm character={editingCharacter} races={races} onComplete={() => setIsDialogOpen(false)}/>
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
