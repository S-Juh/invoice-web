import 'server-only'
import { isFullPage } from '@notionhq/client'
import { notion } from '@/lib/notion/client'
import { env } from '@/lib/env'
import { VIEW_LOG_PROPERTIES, getDateStart } from '@/lib/notion/schema'

/**
 * 견적서 열람 로그 1건을 조회 로그 DB에 기록한다.
 */
export async function recordView(quoteId: string): Promise<void> {
  const viewedAt = new Date().toISOString()

  await notion.pages.create({
    parent: {
      type: 'data_source_id',
      data_source_id: env.NOTION_VIEW_LOG_DATABASE_ID,
    },
    properties: {
      [VIEW_LOG_PROPERTIES.title]: {
        title: [{ type: 'text', text: { content: viewedAt } }],
      },
      [VIEW_LOG_PROPERTIES.viewedAt]: {
        date: { start: viewedAt },
      },
      [VIEW_LOG_PROPERTIES.quote]: {
        relation: [{ id: quoteId }],
      },
    },
  })
}

/**
 * 특정 견적서의 열람 로그 목록을 최신순으로 조회한다.
 */
export async function getViewLogs(
  quoteId: string
): Promise<{ id: string; viewedAt: string }[]> {
  const response = await notion.dataSources.query({
    data_source_id: env.NOTION_VIEW_LOG_DATABASE_ID,
    filter: {
      property: VIEW_LOG_PROPERTIES.quote,
      relation: { contains: quoteId },
    },
    sorts: [
      { property: VIEW_LOG_PROPERTIES.viewedAt, direction: 'descending' },
    ],
  })

  return response.results.filter(isFullPage).map(page => ({
    id: page.id,
    viewedAt: getDateStart(page.properties, VIEW_LOG_PROPERTIES.viewedAt),
  }))
}
