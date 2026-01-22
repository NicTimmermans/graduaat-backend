import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Plus, Sparkles, Trash2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {Feature} from '@/generated/prisma/client'
import {Badge} from '@/components/ui/badge'

interface FeatureOptionCardProps {
  feature: Feature
  removeIcon: boolean
  buttonOnClick?: () => void
}

const FeatureOptionCard: FunctionComponent<FeatureOptionCardProps> = ({feature, removeIcon, buttonOnClick}) => {

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Sparkles className="w-5 h-5 text-[color:var(--color-fantasy-gold)]" />
            </div>
            <div>
              <CardTitle className="text-lg">{feature.name}</CardTitle>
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
        <Badge variant="secondary">{feature.actionEconomy}</Badge>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{feature.description}</p>
      </CardContent>
    </Card>
  )
}

export default FeatureOptionCard