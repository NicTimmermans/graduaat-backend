import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Pencil, Plus, Trash2, Wand2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {Spell} from '@/generated/prisma/client'
import {Badge} from '@/components/ui/badge'

interface ClassSpellCardProps {
  spell: Spell
  obtainedAtLevel?: number
  removeIcon: boolean
  buttonOnClick: () => void
  editOnClick?: () => void
}

const ClassSpellCard: FunctionComponent<ClassSpellCardProps> = ({spell, obtainedAtLevel, removeIcon, buttonOnClick, editOnClick}) => {

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Wand2 className="w-5 h-5 text-[color:var(--color-fantasy-gold)]" />
            </div>
            <div>
              <CardTitle className="text-lg">{spell.name}</CardTitle>
              <CardDescription>
                Level {spell.spellLevel}{obtainedAtLevel && ` • Obtained at Level ${obtainedAtLevel}`}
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
        <Badge variant="secondary">{spell.actionEconomy}</Badge>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{spell.description}</p>
      </CardContent>
    </Card>
  )
}

export default ClassSpellCard