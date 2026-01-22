import React from 'react'
import type {FunctionComponent} from 'react'
import {BookOpen, Plus, Trash2, Star, Pencil} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {Skill} from '@/generated/prisma/client'
import {Badge} from '@/components/ui/badge'

interface CharacterSkillCardContentProps {
  skill: Skill
  isExpertise: boolean
  removeIcon: boolean
  buttonOnClick: () => void
  editOnClick?: () => void
}

const CharacterSkillCardContent: FunctionComponent<CharacterSkillCardContentProps> = ({skill, isExpertise, removeIcon, buttonOnClick, editOnClick}) => {

  return (
    <div
      className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
      <div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[color:var(--color-fantasy-gold)]" />
            <span className="font-medium">{skill.name}</span>
          </div>
          {isExpertise && (
            <Badge variant="outline" className="flex items-center gap-3">
              <Star className="w-4 h-4 text-[color:var(--color-fantasy-gold)]" />
              <span className="font-medium">Expertise</span>
            </Badge>
          )}
        </div>
        <Badge variant="secondary">{skill.ability}</Badge>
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
  )
}

export default CharacterSkillCardContent