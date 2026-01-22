import {getAppointmentsForCurrentUser} from '@/dal/appointments'
import {getAllCharactersWithRaceForCurrentUser} from '@/dal/characters'
import AppointmentsClient from '@/app/(authenticated)/calendar/appointmentsClient'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'

export default async function CalendarPage() {
  const profile = await getSessionProfileFromCookie()
  const characters = await getAllCharactersWithRaceForCurrentUser(profile?.id as string)
  const appointments = await getAppointmentsForCurrentUser(profile?.id || "")

  return <AppointmentsClient appointments={appointments} characters={characters} />
}