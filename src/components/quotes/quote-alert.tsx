import type { ReactNode } from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

interface QuoteAlertProps {
  title: string
  description: string
  variant?: 'default' | 'destructive'
  action?: ReactNode
}

export function QuoteAlert({
  title,
  description,
  variant = 'default',
  action,
}: QuoteAlertProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <Alert variant={variant} className="max-w-md text-center">
        <AlertTitle className="justify-self-center text-base">
          {title}
        </AlertTitle>
        <AlertDescription className="justify-items-center text-center">
          {description}
        </AlertDescription>
      </Alert>
      {action}
    </div>
  )
}
