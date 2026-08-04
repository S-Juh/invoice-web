import { Container } from '@/components/layout/container'
import { PrintButton } from '@/components/quotes/print-button'
import { QuoteHeader } from '@/components/quotes/quote-header'
import { QuoteItemsTable } from '@/components/quotes/quote-items-table'
import { QuoteSummary } from '@/components/quotes/quote-summary'
import type { Quote } from '@/types/quote'

export function QuoteDetail({ quote }: { quote: Quote }) {
  return (
    <Container size="md" className="flex flex-col gap-8 py-12">
      <QuoteHeader quote={quote} />
      <div>
        <p className="mb-2 text-sm font-medium">
          클라이언트: {quote.clientName}
        </p>
        <QuoteItemsTable items={quote.items} />
      </div>
      <QuoteSummary
        subtotal={quote.subtotal}
        vat={quote.vat}
        total={quote.total}
      />
      {quote.memo && (
        <div className="bg-muted/30 text-muted-foreground rounded-md border p-4 text-sm">
          <p className="text-foreground mb-1 font-medium">비고</p>
          <p>{quote.memo}</p>
        </div>
      )}
      <div className="flex justify-end">
        <PrintButton />
      </div>
    </Container>
  )
}
