"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {Input} from '@/components/ui/input'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Plus, UsersIcon} from 'lucide-react'
import type { User } from '@/generated/prisma/client'
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '@/components/ui/table'
import AccountCard from '@/app/(authenticated)/(admin)/accounts/accountCard'
import AccountCreateForm from '@/app/(authenticated)/(admin)/accounts/accountCreateForm'
import AccountUpdateForm from '@/app/(authenticated)/(admin)/accounts/accountUpdateForm'

export default function AccountsClient({ users }: { users: User[] }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const handleAdd = () => {
    setEditingUser(null)
    setIsDialogOpen(true)
  }

  const handleEdit = (user: User) => {
    setEditingUser(user)
    setIsDialogOpen(true)
  }

  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Account Management</h1>
        <p className="text-muted-foreground">Manage user accounts</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <UsersIcon className="w-5 h-5 text-[color:var(--color-fantasy-gold)]" />
              Total Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{users.length}</p>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-xl font-semibold">User Accounts</h2>
      <div className="flex gap-4">
        <Input
          placeholder="Search classes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-sm"
        />
        <Button
          onClick={handleAdd}
          className="bg-[color:var(--color-fantasy-gold)] hover:bg-[color:var(--color-fantasy-bronze)] text-[color:var(--color-fantasy-wood)]"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Account
        </Button>
      </div>
      <div className="space-y-4">

        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Username</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground h-32">
                    No users found
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsers.map((user) => {
                  return (
                    <AccountCard key={user.id} user={user} editOnClick={() => handleEdit(user)}/>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle>{editingUser ? "Edit User" : "Create New User"}</DialogTitle>
          </DialogHeader>
          {editingUser ? (
            <AccountUpdateForm user={editingUser} onComplete={() => setIsDialogOpen(false)}/>
          ) : (
            <AccountCreateForm onComplete={() => setIsDialogOpen(false)}/>
          )}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
