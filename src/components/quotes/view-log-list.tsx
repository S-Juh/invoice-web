import { formatDateTime } from '@/lib/format'

export function ViewLogList({
  logs,
}: {
  logs: { id: string; viewedAt: string }[]
}) {
  if (logs.length === 0) {
    return (
      <p className="text-muted-foreground text-sm">
        아직 열람 기록이 없습니다.
      </p>
    )
  }

  return (
    <ul className="divide-y rounded-md border">
      {logs.map(log => (
        <li key={log.id} className="px-4 py-3 text-sm">
          {formatDateTime(log.viewedAt)}
        </li>
      ))}
    </ul>
  )
}
