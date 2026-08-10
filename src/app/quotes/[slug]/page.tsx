import { notFound } from 'next/navigation'
import { getQuoteBySlug } from '@/lib/notion/quote'
import { recordView } from '@/lib/notion/view-log'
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

  await recordView(quote.id).catch(() => {})

  return <QuoteDetail quote={quote} />
}
