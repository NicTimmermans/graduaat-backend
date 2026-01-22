import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Crown, Eye, Plus, Trash2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {Class} from '@/generated/prisma/client'
import Link from 'next/link'
import type {Route} from 'next'

interface SubclassCardProps {
  subclass: Class
  removeIcon: boolean
  buttonOnClick: () => void
}

const SubclassCard: FunctionComponent<SubclassCardProps> = ({subclass, removeIcon, buttonOnClick}) => {

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Crown className="w-5 h-5 text-[color:var(--color-fantasy-gold)]" />
            </div>
            <div>
              <CardTitle className="text-lg">{subclass.name}</CardTitle>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={buttonOnClick}>
            {removeIcon ? (
              <Trash2 className="w-4 h-4 text-destructive" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{subclass.description}</p>
        {subclass.customText && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{subclass.customText}</p>
        )}
        <div className="flex gap-2">
          <Link href={`/classes/${subclass.id}` as Route} className="flex-1">
            <Button variant="outline" className="w-full bg-transparent">
              <Eye className="w-4 h-4 mr-2" />
              View
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

export default SubclassCard