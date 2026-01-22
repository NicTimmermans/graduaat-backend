import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {CalendarIcon, Clock, Pencil, Trash2, UsersIcon} from 'lucide-react'
import {Button} from '@/components/ui/button'
import {deleteAppointmentServerFunction} from '@/serverFunctions/appointments'
import {useToast} from '@/hooks/use-toast'
import {Badge} from '@/components/ui/badge'
import type {AppointmentWithCharacter} from '@/models/appointment'
import {format} from 'date-fns'

interface AppointmentCardProps {
  appointment: AppointmentWithCharacter
  editOnClick?: () => void
}

const AppointmentCard: FunctionComponent<AppointmentCardProps> = ({appointment, editOnClick}) => {
  const { toast } = useToast()

  const handleDelete = async (appointment: AppointmentWithCharacter) => {
    if (confirm(`Are you sure you want to delete your appointment on "${format(appointment.date, 'PPP')}"?`)) {
      await deleteAppointmentServerFunction({ id: appointment.id })

      toast({
        title: "Appointment deleted",
        description: `appointment on "${format(appointment.date, 'PPP')}" has been removed.`,
      })
    }
  }

  return (
    <Card
      className="transition-all hover:border-[color:var(--color-fantasy-gold)] hover:shadow-lg"
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <CalendarIcon className="w-5 h-5 text-[color:var(--color-fantasy-gold)]" />
              <CardTitle>{appointment.title}</CardTitle>
            </div>
            <CardDescription className="space-y-1">

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {format(appointment.date, 'PPP')}
              </div>
              {appointment.character && (
                <div className="flex items-center gap-2">
                  <UsersIcon className="w-4 h-4" />
                  <p className="text-sm text-muted-foreground">Playing as: {appointment.character.name} <Badge variant="secondary"> Level {appointment.character.level}</Badge></p>
                </div>
              )}
            </CardDescription>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{appointment.description}</p>
            </CardContent>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={editOnClick}>
              <Pencil className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => handleDelete(appointment)}>
              <Trash2 className="w-4 h-4 text-destructive" />
            </Button>
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}

export default AppointmentCard