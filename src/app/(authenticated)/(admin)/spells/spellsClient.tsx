"use client"

import type React from "react"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {Card, CardContent} from '@/components/ui/card'
import {Plus} from 'lucide-react'
import type {Spell} from '@/generated/prisma/client'
import SpellCard from '@/app/(authenticated)/(admin)/spells/spellCard'
import SpellForm from '@/app/(authenticated)/(admin)/spells/spellForm'

interface SpellsClientProps {
  spells: Spell[]
}
export default function SpellsClient({ spells }: SpellsClientProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingSpell, setEditingSpell] = useState<Spell | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const handleAdd = () => {
    setEditingSpell(null)
    setIsDialogOpen(true)
  }

  const handleEdit = (spell: Spell) => {
    setEditingSpell(spell)
    setIsDialogOpen(true)
  }

  const filteredSpells = spells.filter(
    (spell) =>
      spell.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      spell.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Spells</h1>
        <p className="text-muted-foreground">Manage your spell database</p>
      </div>

      <div className="flex gap-4">
        <Input
          placeholder="Search spells..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm"
        />
        <Button
          onClick={handleAdd}
          className="bg-[color:var(--color-fantasy-gold)] hover:bg-[color:var(--color-fantasy-bronze)] text-[color:var(--color-fantasy-wood)]"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Spell
        </Button>
      </div>

      {filteredSpells.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">No spells found</CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSpells.map((spell) => {
            return (
              <SpellCard key={spell.id} spell={spell} editOnClick={() => handleEdit(spell)}/>
            )
          })}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>{editingSpell ? "Edit Spell" : "Create New Spell"}</DialogTitle>
          </DialogHeader>
          <SpellForm spell={editingSpell} onComplete={() => setIsDialogOpen(false)}/>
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
