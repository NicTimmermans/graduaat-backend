import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Layers, Pencil, Plus, Trash2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {FeatureChoice} from '@/generated/prisma/client'

interface ClassFeatureChoiceCardProps {
  featureChoice: FeatureChoice
  obtainedAtLevel?: number
  removeIcon: boolean
  buttonOnClick: () => void
  editOnClick?: () => void
}

const ClassFeatureChoiceCard: FunctionComponent<ClassFeatureChoiceCardProps> = ({featureChoice, obtainedAtLevel, removeIcon, buttonOnClick, editOnClick}) => {

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Layers className="w-5 h-5 text-[color:var(--color-fantasy-gold)]" />
            </div>
            <div>
              <CardTitle className="text-lg">{featureChoice.name}</CardTitle>
              <CardDescription>
                {obtainedAtLevel && `Obtained at Level ${obtainedAtLevel}`}&nbsp;
              </CardDescription>
            </div>
          </div>
          <div>
            {editOnClick && (
              <Button variant="ghost" size="icon" onClick={editOnClick}>
                <Pencil className="w-4 h-4" />
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={buttonOnClick}>
              {removeIcon ? (
                <Trash2 className="w-4 h-4 text-destructive" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{featureChoice.description}</p>
      </CardContent>
    </Card>
  )
}

export default ClassFeatureChoiceCard