"use client"

import Link from "next/link"
import type { Route } from "next"
import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield } from "lucide-react"
import {useZodValidatedForm} from '@/lib/useZodValidatedForm'
import {registerSchema} from '@/schemas/userSchemas'
import {registerAction} from '@/serverFunctions/users'
import Form from '@/components/custom/form'
import FormInput from '@/components/custom/formInput'
import SubmitButtonWithLoading from '@/components/custom/submitButtonWithLoading'

export default function RegisterPage() {
  const [form, Register, actionResult] = useZodValidatedForm(
    registerSchema,
    registerAction,
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2d2416] via-[#3d3020] to-[#1a1410] p-4">
      <Card className="w-full max-w-md border-2 border-[color:var(--color-fantasy-gold)]/20 bg-card/95 backdrop-blur">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Shield className="w-8 h-8 text-[color:var(--color-fantasy-gold)]" />
          </div>
          <CardTitle className="text-3xl font-bold text-balance">Join the Realm</CardTitle>
          <CardDescription className="text-balance">
            Create your account to start managing your adventures
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form hookForm={form} action={Register}>
            <FormInput name="email" label="Email address" defaultValue={actionResult?.submittedData?.email ?? ''} />

            <FormInput name="username" label="Username" defaultValue={actionResult?.submittedData?.username ?? ''} />

            <FormInput name="password" label="Password" type="password" defaultValue={actionResult?.submittedData?.password ?? ''} />

            <FormInput name="passwordConfirmation" label="Confirm your password" type="password" defaultValue={actionResult?.submittedData?.passwordConfirmation ?? ''} />

            <SubmitButtonWithLoading
              loadingText="Creating your account..."
              text="Sign up"
            />
          </Form>
          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href={'/login' as Route} className="text-[color:var(--color-fantasy-gold)] hover:underline font-medium">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
