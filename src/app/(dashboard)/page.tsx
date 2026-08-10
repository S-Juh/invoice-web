import { Container } from '@/components/layout/container'
import { QuoteList } from '@/components/quotes/quote-list'
import { getQuotes } from '@/lib/notion/quote'

export default async function InvoiceListPage() {
  const quotes = await getQuotes()

  return (
    <Container size="lg" className="flex flex-col gap-6 py-12">
      <h1 className="text-xl font-semibold">Invoice List</h1>
      <QuoteList quotes={quotes} />
    </Container>
  )
}
