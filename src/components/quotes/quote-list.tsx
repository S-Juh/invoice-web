import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatDate } from '@/lib/format'
import type { QuoteSummary } from '@/types/quote'

const STATUS_VARIANT: Record<
  QuoteSummary['status'],
  'secondary' | 'default' | 'destructive'
> = {
  초안: 'secondary',
  발행됨: 'default',
  만료: 'destructive',
}

export function QuoteList({ quotes }: { quotes: QuoteSummary[] }) {
  if (quotes.length === 0) {
    return (
      <p className="text-muted-foreground text-sm">등록된 견적서가 없습니다.</p>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>견적서 번호</TableHead>
          <TableHead>클라이언트</TableHead>
          <TableHead>발행일</TableHead>
          <TableHead>상태</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {quotes.map(quote => (
          <TableRow key={quote.id} className="cursor-pointer">
            <TableCell className="p-0">
              <Link
                href={`/invoices/${quote.id}`}
                className="block px-4 py-2 font-medium"
              >
                {quote.quoteNumber}
              </Link>
            </TableCell>
            <TableCell>{quote.clientName}</TableCell>
            <TableCell>{formatDate(quote.issueDate)}</TableCell>
            <TableCell>
              <Badge variant={STATUS_VARIANT[quote.status]}>
                {quote.status}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
