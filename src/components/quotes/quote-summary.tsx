import { formatCurrency } from '@/lib/format'

interface QuoteSummaryProps {
  subtotal: number
  vat: number
  total: number
}

export function QuoteSummary({ subtotal, vat, total }: QuoteSummaryProps) {
  return (
    <div className="flex flex-col items-end gap-1 border-t pt-4">
      <div className="text-muted-foreground flex w-full max-w-xs justify-between text-sm">
        <span>공급가액</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
      <div className="text-muted-foreground flex w-full max-w-xs justify-between text-sm">
        <span>부가세</span>
        <span>{formatCurrency(vat)}</span>
      </div>
      <div className="flex w-full max-w-xs justify-between text-base font-semibold">
        <span>총액</span>
        <span>{formatCurrency(total)}</span>
      </div>
    </div>
  )
}
