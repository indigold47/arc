import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { PageWrapper } from '@/components/shared/page-wrapper'
import { signIn, signInWithGoogle, getFirebaseAuthErrorMessage } from '@/services/auth'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email || !password) return

    setLoading(true)
    try {
      await signIn(email, password)
      navigate({ to: '/' })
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
          <p className="text-3xl">🌙</p>
          <h1 className="font-display text-3xl font-semibold text-stone-900">
            Welcome back
          </h1>
          <p className="text-stone-500">Continue your goddess journey</p>
        </div>

        <Card className="space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-sm text-persephone-600 hover:text-persephone-700"
              >
                Forgot password?
              </Link>
            </div>
            <Button type="submit" loading={loading} className="w-full">
              Sign In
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
          Don't have an account?{' '}
          <Link to="/signup" className="font-medium text-persephone-600 hover:text-persephone-700">
            Sign up
          </Link>
        </p>
      </div>
    </PageWrapper>
  )
}
