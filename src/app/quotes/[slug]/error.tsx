'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { QuoteAlert } from '@/components/quotes/quote-alert'

export default function QuoteError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <QuoteAlert
      variant="destructive"
      title="일시적인 오류가 발생했습니다"
      description="잠시 후 다시 시도해 주세요."
      action={<Button onClick={reset}>다시 시도</Button>}
    />
  )
}
