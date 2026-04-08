import { useState, type FormEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { toast } from 'sonner'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { PageWrapper } from '@/components/shared/page-wrapper'
import { sendPasswordReset } from '@/services/auth'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email) return

    setLoading(true)
    try {
      await sendPasswordReset(email)
      setSent(true)
      toast.success('Reset email sent — check your inbox')
    } catch (err: any) {
      // Don't reveal if email exists or not
      setSent(true)
      toast.success('If an account exists, a reset email has been sent')
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageWrapper className="flex min-h-svh flex-col items-center justify-center">
      <div className="w-full space-y-8">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-stone-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>

        <div className="space-y-2">
          <h1 className="font-display text-3xl font-semibold text-stone-900">
            Reset your password
          </h1>
          <p className="text-stone-500">
            Enter your email and we'll send you a link to reset your password.
          </p>
        </div>

        <Card>
          {sent ? (
            <div className="space-y-4 text-center py-4">
              <p className="text-3xl">📬</p>
              <p className="text-stone-600">
                Check your email for a reset link. It might take a minute to arrive.
              </p>
              <Button variant="ghost" onClick={() => setSent(false)} className="mx-auto">
                Try another email
              </Button>
            </div>
          ) : (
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
              <Button type="submit" loading={loading} className="w-full">
                Send Reset Link
              </Button>
            </form>
          )}
        </Card>
      </div>
    </PageWrapper>
  )
}
