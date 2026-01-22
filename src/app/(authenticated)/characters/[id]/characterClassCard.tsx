import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import { Plus, Trash2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {Class} from '@/generated/prisma/client'

interface CharacterClassCardProps {
  cls: Class
  removeIcon: boolean
  buttonOnClick: () => void
}

const CharacterClassCard: FunctionComponent<CharacterClassCardProps> = ({cls, removeIcon, buttonOnClick}) => {

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{cls.name}</CardTitle>
            <CardDescription>{cls.superClassId ? 'Subclass' : 'Main Class'}</CardDescription>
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
        <p className="text-sm text-muted-foreground line-clamp-2">{cls.description}</p>
      </CardContent>
    </Card>
  )
}

export default CharacterClassCard