'use client'

import { useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'

import { Action } from '@/components/action'
import { Heading } from '@/components/heading'
import { Field } from '@/components/field'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { authClient } from '@/lib/auth-client'
import { Button } from './ui/button'
import { redirect } from 'next/navigation'

export function Login() {
  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());


    const { data, error } = await authClient.signIn.email({
      email: user.email as string,
      password: user.password as string,
    });
    console.log('Sign up response:', { data, error });

    if (data) {
      redirect('/');
    }
  }
  return (
    <main className="shell main">
      <Card className="auth glass padded">
        <Heading
          level={1}
          label="GEARGRID"
          title="Welcome back"
          copy="Log in to manage your equipment rentals."
        />

        <div className="form-stack">
          <form onSubmit={handleSignIn}>
            <Field label="Email">
              <Input type="email" name='email' placeholder="alex@example.com" />
            </Field>

            <Field label="Password">
              <Input type="password" name='password' placeholder="Enter your password" />
            </Field>

            <Button type="submit">

              Log in
              <FiArrowRight size={17} className="shrink-0" aria-hidden="true" />
            </Button>

          </form>
        </div>

        <div className="mt-4">
          <Action kind="ghost" href="/register/">
            New to GearGrid? Register
          </Action>
        </div>
      </Card>
    </main>
  )
}

export function Register() {
  const [role, setRole] = useState('customer');

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());


    const { data, error } = await authClient.signUp.email({
      name: user.name as string,
      email: user.email as string,
      password: user.password as string,
      image: user.image as string,
      role,
    });

    console.log('Sign up response:', { data, error });
  }

  return (
    <main className="shell main">
      <Card className="auth glass padded">
        <Heading
          level={1}
          label="GEARGRID"
          title="Create your account"
          copy="Find equipment for your next project or list your own."
        />

        <div className="form-stack">
          <form onSubmit={handleSignUp}>

            <Field label="Full name">
              <Input type="text" name='name' placeholder="Alex Morgan" required />
            </Field>

            <Field label="Email">
              <Input type="email" name='email' placeholder="alex@example.com" required />
            </Field>

            <Field label="Password">
              <Input type="password" name='password' placeholder="Choose a password" required />

            </Field>
            <Field label="Image URL">
              <Input type="url" name='image' placeholder="profile image url (optional)" />
            </Field>

            {/* Account Role Selection */}
            <div className="space-y-3">
              <Label>You are</Label>

              <RadioGroup
                value={role}
                onValueChange={setRole}
                className="grid grid-cols-2 gap-3"
              >
                <div className="flex items-center gap-2 rounded-lg border p-3">
                  <RadioGroupItem value="customer" id="customer" />
                  <Label htmlFor="customer" className="cursor-pointer" >
                    customer
                  </Label>
                </div>

                <div className="flex items-center gap-2 rounded-lg border p-3">
                  <RadioGroupItem value="owner" id="owner" />
                  <Label htmlFor="owner" className="cursor-pointer">
                    owner
                  </Label>
                </div>
              </RadioGroup>
            </div>


            <Button type="submit">
              Create account
              <FiArrowRight size={17} className="shrink-0" aria-hidden="true" />
            </Button>
          </form>
        </div>

        <div className="mt-4">
          <Action kind="ghost" href="/login/">
            Already have an account? Log in
          </Action>
        </div>
      </Card>
    </main>
  )
}

