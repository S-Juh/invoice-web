import { notFound } from 'next/navigation'
import { Container } from '@/components/layout/container'
import { ViewLogList } from '@/components/quotes/view-log-list'
import { getQuoteBySlug } from '@/lib/notion/quote'
import { getViewLogs } from '@/lib/notion/view-log'

export default async function QuoteLogsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const quote = await getQuoteBySlug(slug)

  if (!quote) {
    notFound()
  }

  const logs = await getViewLogs(quote.id)

  return (
    <Container size="md" className="flex flex-col gap-6 py-12">
      <div>
        <h1 className="text-xl font-semibold">{quote.quoteNumber} 조회 로그</h1>
        <p className="text-muted-foreground text-sm">
          클라이언트: {quote.clientName}
        </p>
      </div>
      <ViewLogList logs={logs} />
    </Container>
  )
}
