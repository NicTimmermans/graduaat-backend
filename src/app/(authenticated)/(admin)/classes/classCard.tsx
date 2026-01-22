import React from 'react'
import type {FunctionComponent} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card'
import {Crown, Eye, Pencil, Shield, Trash2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {Class} from '@/generated/prisma/client'
import {deleteClassServerFunction} from '@/serverFunctions/classes'
import {useToast} from '@/hooks/use-toast'
import {Badge} from '@/components/ui/badge'
import Link from 'next/link'
import type {Route} from 'next'

interface ClassCardProps {
  cls: Class
  superClassName?: string | null
  editOnClick?: () => void
}

const ClassCard: FunctionComponent<ClassCardProps> = ({cls, superClassName, editOnClick}) => {
  const { toast } = useToast()

  const handleDelete = async (cls: Class) => {
    if (confirm(`Are you sure you want to delete "${cls.name}"?`)) {
      await deleteClassServerFunction({ id: cls.id })

      toast({
        title: "Class deleted",
        description: `${cls.name} has been removed.`,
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
            {cls.superClassId ? (
              <Crown className="w-6 h-6 text-[color:var(--color-fantasy-gold)]" />
            ) : (
              <Shield className="w-6 h-6 text-[color:var(--color-fantasy-gold)]" />
            )}
          </div>
          <Badge variant="secondary">{cls.superClassId ? "Subclass" : "Main Class"}</Badge>
        </div>
        <CardTitle>{cls.name}</CardTitle>
        <CardDescription>
          {superClassName ? `Subclass of ${superClassName}` : `Subclass choice at Level ${cls.subclassChoiceLevel}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{cls.description}</p>
        {cls.customText && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{cls.customText}</p>
        )}
        <div className="flex gap-2">
          <Link href={`/classes/${cls.id}` as Route} className="flex-1">
            <Button variant="outline" className="w-full bg-transparent">
              <Eye className="w-4 h-4 mr-2" />
              View
            </Button>
          </Link>
          <Button variant="ghost" size="icon" onClick={editOnClick}>
            <Pencil className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => handleDelete(cls)}>
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default ClassCard