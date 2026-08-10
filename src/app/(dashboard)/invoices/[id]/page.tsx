import { notFound } from 'next/navigation'
import { getQuoteBySlug } from '@/lib/notion/quote'
import { QuoteDetail } from '@/components/quotes/quote-detail'

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const quote = await getQuoteBySlug(id)

  if (!quote) {
    notFound()
  }

  return <QuoteDetail quote={quote} />
}
