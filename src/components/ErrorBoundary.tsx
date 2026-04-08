import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-svh items-center justify-center px-4">
          <div className="text-center space-y-4 max-w-sm">
            <p className="text-4xl">🌙</p>
            <h1 className="font-display text-2xl font-semibold text-stone-900">
              Something went wrong
            </h1>
            <p className="text-stone-500">
              The stars misaligned for a moment. Let's try again.
            </p>
            <Button
              variant="primary"
              onClick={() => {
                this.setState({ hasError: false })
                window.location.reload()
              }}
            >
              Refresh
            </Button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
