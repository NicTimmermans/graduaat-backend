import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Pencil, Target, Trash2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {Skill} from '@/generated/prisma/client'
import {useToast} from '@/hooks/use-toast'
import {Badge} from '@/components/ui/badge'
import {deleteSkillServerFunction} from '@/serverFunctions/skills'

interface SkillCardProps {
  skill: Skill
  editOnClick?: () => void
}

const SkillCard: FunctionComponent<SkillCardProps> = ({skill, editOnClick}) => {
  const { toast } = useToast()

  const handleDelete = async (skill: Skill) => {
    if (!confirm(`Are you sure you want to delete "${skill.name}"?`)) return

    await deleteSkillServerFunction({ id: skill.id })

    toast({
      title: 'Skill deleted',
      description: `${skill.name} has been removed.`,
    })
  }

  return (
    <Card
      className="transition-all hover:border-[color:var(--color-fantasy-gold)] hover:shadow-lg"
    >
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="p-3 rounded-lg bg-primary/10">
            <Target className="w-6 h-6 text-[color:var(--color-fantasy-gold)]" />
          </div>
          <Badge variant="secondary">{skill.ability}</Badge>
        </div>
        <CardTitle>{skill.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={editOnClick} className="ml-auto">
            <Pencil className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => handleDelete(skill)}>
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default SkillCard