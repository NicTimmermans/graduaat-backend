"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent} from "@/components/ui/card"
import { Plus } from "lucide-react"
import {PageHeader} from '@/components/v0/page-header'
import type {Skill} from '@/generated/prisma/client'
import SkillCard from '@/app/(authenticated)/(admin)/skills/skillCard'
import SkillForm from '@/app/(authenticated)/(admin)/skills/skillForm'

interface SkillsClientProps {
  skills: Skill[]
}
export default function SkillsClient({ skills }: SkillsClientProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const handleAdd = () => {
    setEditingSkill(null)
    setIsDialogOpen(true)
  }

  const handleEdit = (skill: Skill) => {
    setEditingSkill(skill)
    setIsDialogOpen(true)
  }

  const filteredSkills = skills.filter((skill) => skill.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="space-y-6">
      <PageHeader
        title="Skills"
        description="Manage character skill proficiencies and their associated abilities"
      />

      <div className="flex gap-4">
        <Input
          placeholder="Search skills..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm"
        />
        <Button
          onClick={handleAdd}
          className="bg-[color:var(--color-fantasy-gold)] hover:bg-[color:var(--color-fantasy-bronze)] text-[color:var(--color-fantasy-wood)]"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Skill
        </Button>
      </div>

      {filteredSkills.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">No skills found</CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => {
            return (
              <SkillCard key={skill.id} skill={skill} editOnClick={() => handleEdit(skill)}/>
            )
          })}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>{editingSkill ? "Edit Skill" : "Create New Skill"}</DialogTitle>
          </DialogHeader>
          <SkillForm skill={editingSkill} onComplete={() => setIsDialogOpen(false)}></SkillForm>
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
