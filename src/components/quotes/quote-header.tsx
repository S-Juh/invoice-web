import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/format'
import type { Quote } from '@/types/quote'

const STATUS_VARIANT: Record<
  Quote['status'],
  'secondary' | 'default' | 'destructive'
> = {
  초안: 'secondary',
  발행됨: 'default',
  만료: 'destructive',
}

export function QuoteHeader({ quote }: { quote: Quote }) {
  return (
    <div className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p className="text-muted-foreground text-sm">
          {quote.supplierInfo.companyName}
        </p>
        <p className="text-muted-foreground text-xs">
          {quote.supplierInfo.businessRegistrationNumber} ·{' '}
          {quote.supplierInfo.contact}
        </p>
      </div>
      <div className="text-left sm:text-right">
        <div className="flex items-center gap-2 sm:justify-end">
          <h1 className="text-xl font-semibold">{quote.quoteNumber}</h1>
          <Badge variant={STATUS_VARIANT[quote.status]}>{quote.status}</Badge>
        </div>
        <p className="text-muted-foreground text-sm">
          발행일 {formatDate(quote.issueDate)}
        </p>
        <p className="text-muted-foreground text-sm">
          유효기간 {formatDate(quote.validUntil)}
        </p>
      </div>
    </div>
  )
}
