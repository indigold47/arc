import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { PageWrapper } from '@/components/shared/page-wrapper'
import { signUp, signInWithGoogle, getFirebaseAuthErrorMessage } from '@/services/auth'

export default function Signup() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate(): boolean {
    const newErrors: Record<string, string> = {}
    if (!email) newErrors.email = 'Email is required'
    if (!password) newErrors.password = 'Password is required'
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    if (password !== confirmPassword) newErrors.confirm = 'Passwords don\'t match'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      await signUp(email, password)
      navigate({ to: '/onboarding' })
    } catch (err: any) {
      toast.error(getFirebaseAuthErrorMessage(err.code))
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogle() {
    setGoogleLoading(true)
    try {
      await signInWithGoogle()
      navigate({ to: '/' })
    } catch (err: any) {
      toast.error(getFirebaseAuthErrorMessage(err.code))
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <PageWrapper className="flex min-h-svh flex-col items-center justify-center">
      <div className="w-full space-y-8">
        <div className="text-center space-y-2">
          <p className="text-3xl">✨</p>
          <h1 className="font-display text-3xl font-semibold text-stone-900">
            Begin your journey
          </h1>
          <p className="text-stone-500">Discover your goddess archetype</p>
        </div>

        <Card className="space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              autoComplete="email"
            />
            <Input
              label="Password"
              type="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              autoComplete="new-password"
            />
            <Input
              label="Confirm password"
              type="password"
              placeholder="Type your password again"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={errors.confirm}
              autoComplete="new-password"
            />
            <Button type="submit" loading={loading} className="w-full">
              Create Account
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-stone-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-3 text-stone-400">or</span>
            </div>
          </div>

          <Button
            variant="secondary"
            onClick={handleGoogle}
            loading={googleLoading}
            className="w-full"
          >
            Continue with Google
          </Button>
        </Card>

        <p className="text-center text-sm text-stone-500">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-persephone-600 hover:text-persephone-700">
            Sign in
          </Link>
        </p>
      </div>
    </PageWrapper>
  )
}
