import {getClasses} from '@/dal/classes'
import ClassesClient from '@/app/(authenticated)/(admin)/classes/classesClient'

export default async function ClassesPage() {
  const classes = await getClasses()

  return <ClassesClient classes={classes} />
}