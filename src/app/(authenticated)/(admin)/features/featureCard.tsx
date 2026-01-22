import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Pencil, Sparkles, Trash2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {Feature} from '@/generated/prisma/client'
import {deleteFeatureServerFunction} from '@/serverFunctions/features'
import {useToast} from '@/hooks/use-toast'
import {Badge} from '@/components/ui/badge'

interface FeatureCardProps {
  feature: Feature
  editOnClick?: () => void
}

const FeatureCard: FunctionComponent<FeatureCardProps> = ({feature, editOnClick}) => {
  const { toast } = useToast()

  const handleDelete = async (feature: Feature) => {
    if (confirm(`Are you sure you want to delete "${feature.name}"?`)) {
      await deleteFeatureServerFunction({ id: feature.id })

      toast({
        title: "Feature deleted",
        description: `${feature.name} has been removed.`,
      })
    }
  }

  return (
    <Card
      className="transition-all hover:border-[color:var(--color-fantasy-gold)] hover:shadow-lg"
    >
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="p-3 rounded-lg bg-primary/10">
            <Sparkles className="w-6 h-6 text-[color:var(--color-fantasy-gold)]" />
          </div>
          {feature.allowChoiceOption && <Badge variant="secondary">Choice Option</Badge>}
        </div>
        <CardTitle>{feature.name}</CardTitle>
        <Badge variant="secondary">{feature.actionEconomy}</Badge>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{feature.description}</p>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={editOnClick} className="ml-auto">
            <Pencil className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => handleDelete(feature)}>
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default FeatureCard