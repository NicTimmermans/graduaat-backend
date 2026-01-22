"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {Card, CardContent} from '@/components/ui/card'
import {Plus} from 'lucide-react'
import type { Class } from '@/generated/prisma/client'
import ClassForm from '@/app/(authenticated)/(admin)/classes/classForm'
import ClassCard from '@/app/(authenticated)/(admin)/classes/classCard'

export default function ClassesClient({ classes }: { classes: Class[] }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingClass, setEditingClass] = useState<Class | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const handleAdd = () => {
    setEditingClass(null)
    setIsDialogOpen(true)
  }

  const handleEdit = (cls: Class) => {
    setEditingClass(cls)
    setIsDialogOpen(true)
  }

  const filteredClasses = classes.filter(
    (cls) =>
      cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cls.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Classes & Subclasses</h1>
        <p className="text-muted-foreground">Manage character classes and their specializations</p>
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
          Add Class/Subclass
        </Button>
      </div>

      {filteredClasses.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">No classes found</CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredClasses.map((cls) => {
            const superClassName = cls.superClassId ? classes.find((c) => c.id === cls.superClassId) : null
            return (
              <ClassCard key={cls.id} cls={cls} superClassName={superClassName?.name} editOnClick={() => handleEdit(cls)}/>
            )
          })}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>{editingClass ? "Edit Class" : "Create New Class/Subclass"}</DialogTitle>
          </DialogHeader>
            <ClassForm cls={editingClass} onComplete={() => setIsDialogOpen(false)}/>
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
