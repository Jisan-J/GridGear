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
import { toast } from 'sonner'
import { authClient, signIn } from '@/lib/auth-client'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'
import { FaGoogle } from 'react-icons/fa'

const handleGoogleSignIn = async () => {
  try {
    const { error } = await signIn.social({
      provider: 'google',
      callbackURL: '/',
    })

    if (error) {
      toast.error(error.message || 'Google sign-in failed. Check the OAuth configuration.')
    }
  } catch (error) {
    toast.error(
      error instanceof Error
        ? error.message
        : 'Google sign-in request failed. Check the OAuth configuration.',
    )
  }
}

export function Login() {
  const router = useRouter()
  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const user = Object.fromEntries(formData.entries());


    const { data, error } = await authClient.signIn.email({
      email: user.email as string,
      password: user.password as string,
    });
    if (!error && data) {
      toast.success('Login successful')
      router.push('/')
    } else {
      toast.error('Email or password is incorrect')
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

            <Button type="submit" className='my-4'>

              Log in
              <FiArrowRight size={17} className="shrink-0" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full"
            >
              <FaGoogle />
              Continue with Google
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
      phone: Number(user.phone),
      role,
    });

    console.log('Sign up response:', { data, error });

    if (!error && data) {
      toast.success('Account created')
    }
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
            <Field label="Phone">
              <Input type="number" name='phone' placeholder="+8801.....565" required />
            </Field>

            <Field label="Password">
              <Input
                type="password"
                name='password'
                placeholder="Choose a password"
                minLength={6}
                pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s]).{6,}"
                title="Use at least 6 characters, including uppercase and lowercase letters, a number, and a symbol."
                required
              />
              <p className="text-sm text-muted-foreground">
                Use at least 6 characters, including uppercase and lowercase letters, a number, and a symbol.
              </p>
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


            <Button type="submit" className='my-4'>
              Create account
              <FiArrowRight size={17} className="shrink-0" aria-hidden="true" />
            </Button>

            <Button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full"
            >
              <FaGoogle />
              Continue with Google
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

