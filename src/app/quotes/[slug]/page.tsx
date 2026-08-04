import { notFound } from 'next/navigation'
import { getQuoteBySlug } from '@/lib/notion/quote'
import { QuoteDetail } from '@/components/quotes/quote-detail'

export default async function QuotePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const quote = await getQuoteBySlug(slug)

  if (!quote) {
    notFound()
  }

  return <QuoteDetail quote={quote} />
}
