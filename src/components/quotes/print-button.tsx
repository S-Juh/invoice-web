'use client'

import { Button } from '@/components/ui/button'

export function PrintButton() {
  return (
    <Button className="print:hidden" onClick={() => window.print()}>
      PDF로 저장
    </Button>
  )
}
