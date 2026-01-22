import {getAvailableFeatureChoicesForClass} from '@/dal/featureChoices'
import {getAvailableFeaturesForClass} from '@/dal/features'
import ClassDetailsClient from '@/app/(authenticated)/(admin)/classes/[id]/classDetailsClient'
import {getAvailableSubclasses, getClass, getFullClass} from '@/dal/classes'
import {getAvailableSpellsForClass} from '@/dal/spells'
import Link from 'next/link'
import type {Route} from 'next'
import {Button} from '@/components/ui/button'
import type React from 'react'

export default async function ClassDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const classId = await params
  const cls = await getFullClass(classId.id)

  if (!cls){
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-2">Class not found</h2>
        <Link href={'/classes' as Route}>
          <Button variant="link">Back to Classes</Button>
        </Link>
      </div>
    )
  }
  else
  {
    const availableSpells = await getAvailableSpellsForClass(cls.id)
    const availableFeatures = await getAvailableFeaturesForClass(cls.id)
    const availableFeatureChoices = await getAvailableFeatureChoicesForClass(cls.id)
    const availableSubclasses = await getAvailableSubclasses(cls.id)

    if (!cls.superClassId){
      return <ClassDetailsClient cls={cls}
                                 availableSpells={availableSpells}
                                 availableFeatures={availableFeatures}
                                 availableFeatureChoices={availableFeatureChoices}
                                 availableSubclasses={availableSubclasses}/>
    }
    else {
      const superClass = await getClass(cls.superClassId)
      return <ClassDetailsClient cls={cls}
                                 availableSpells={availableSpells}
                                 availableFeatures={availableFeatures}
                                 availableFeatureChoices={availableFeatureChoices}
                                 availableSubclasses={availableSubclasses}
                                 superClass={superClass}/>
    }
  }
}