import { BoardDetailPage } from '@/pages/BoardDetailPage'
import { createLazyFileRoute } from '@tanstack/react-router'

export const Route = createLazyFileRoute('/_authenticated/boards/$boardid')({
    component: BoardDetailPage,
})
