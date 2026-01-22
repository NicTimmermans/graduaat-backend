"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {CalendarIcon, Plus, UsersIcon} from 'lucide-react'
import type {AppointmentWithCharacter} from '@/models/appointment'
import type {Character} from '@/generated/prisma/client'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import AppointmentCard from '@/app/(authenticated)/calendar/appointmentCard'
import AppointmentForm from '@/app/(authenticated)/calendar/appointmentForm'

export default function AppointmentsClient({ appointments, characters }: { appointments: AppointmentWithCharacter[], characters: Character[] }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState<AppointmentWithCharacter | null>(null)

  const handleAdd = () => {
    setEditingAppointment(null)
    setIsDialogOpen(true)
  }

  const handleEdit = (appointment: AppointmentWithCharacter) => {
    setEditingAppointment(appointment)
    setIsDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Session Calendar</h1>
          <p className="text-muted-foreground">Schedule and manage your D&D sessions</p>
        </div>
        <Button
          onClick={handleAdd}
          className="bg-[color:var(--color-fantasy-gold)] hover:bg-[color:var(--color-fantasy-bronze)] text-[color:var(--color-fantasy-wood)]"
        >
          <Plus className="w-4 h-4 mr-2" />
          Schedule Session
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-[color:var(--color-fantasy-gold)]" />
              Upcoming Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{appointments.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <UsersIcon className="w-5 h-5 text-[color:var(--color-fantasy-gold)]" />
              Active Characters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{characters.length}</p>
          </CardContent>
        </Card>
      </div>

      {appointments.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            No sessions scheduled. Click the button above to schedule your first session.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {appointments.map((appointment) => {
            return (
              <AppointmentCard key={appointment.id} appointment={appointment} editOnClick={() => handleEdit(appointment)}/>
            )
          })}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>{editingAppointment ? "Edit Appointment" : "Schedule New Session"}</DialogTitle>
          </DialogHeader>
            <AppointmentForm appointment={editingAppointment} characters={characters} onComplete={() => setIsDialogOpen(false)}/>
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
