import AccountsClient from '@/app/(authenticated)/(admin)/accounts/accountsClient'
import {getUsers} from '@/dal/users'

export default async function AccountsPage() {
  const users = await getUsers()

  return <AccountsClient users={users} />
}