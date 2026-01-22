import React from 'react'
import type {FunctionComponent} from 'react'
import {Mail, Pencil, Trash2} from 'lucide-react'
import {Button} from '@/components/ui/button'
import type {User} from '@/generated/prisma/client'
import {deleteAccountServerFunction} from '@/serverFunctions/users'
import {useToast} from '@/hooks/use-toast'
import {Badge} from '@/components/ui/badge'
import {TableCell, TableRow} from '@/components/ui/table'

interface UserCardProps {
  user: User
  editOnClick?: () => void
}

const AccountCard: FunctionComponent<UserCardProps> = ({user, editOnClick}) => {
  const { toast } = useToast()

  const handleDelete = async (user: User) => {
    if (confirm(`Are you sure you want to delete "${user.username}"?`)) {
      await deleteAccountServerFunction({ id: user.id })

      toast({
        title: "Account deleted",
        description: `${user.username} has been removed.`,
      })
    }
  }

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-muted-foreground" />
          {user.email}
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          {user.username}
        </div>
      </TableCell>
      <TableCell>
        <Badge variant="secondary">{user.role || "Unknown"}</Badge>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={editOnClick}>
            <Pencil className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => handleDelete(user)}>
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  )
}

export default AccountCard