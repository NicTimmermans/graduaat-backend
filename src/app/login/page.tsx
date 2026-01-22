"use client"

import type React from "react"
import Link from "next/link"
import type { Route } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield } from "lucide-react"
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import {signInAction} from '@/serverFunctions/users'
import {signInSchema} from '@/schemas/userSchemas'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'

export default function LoginPage() {
  const [form, SignIn, actionResult] = useZodValidatedForm(
    signInSchema,
    signInAction,
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2d2416] via-[#3d3020] to-[#1a1410] p-4">
      <Card className="w-full max-w-md border-2 border-[color:var(--color-fantasy-gold)]/20 bg-card/95 backdrop-blur">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Shield className="w-8 h-8 text-[color:var(--color-fantasy-gold)]" />
          </div>
          <CardTitle className="text-3xl font-bold text-balance">D&D Leveler</CardTitle>
          <CardDescription className="text-balance">
            Enter your credentials to access the management system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form hookForm={form} action={SignIn}>
            <FormInput name="email" label="Email address" defaultValue={actionResult?.submittedData?.name ?? ''}/>
            <FormInput name="password" label="Password" type="password" defaultValue={actionResult?.submittedData?.password ?? ''} />
            <SubmitButtonWithLoading
              loadingText="Logging in ..."
              text="Log in"
            />
          </Form>
          <div className="text-center text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link href={'/register' as Route} className="text-[color:var(--color-fantasy-gold)] hover:underline font-medium">
              Create one
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
