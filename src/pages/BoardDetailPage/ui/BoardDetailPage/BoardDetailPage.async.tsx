import { PageLoader } from '@/widgets/PageLoader'
import { lazy, Suspense } from 'react'

const BoardDetailPageAsync = lazy(() => import('./BoardDetailPage'))

export const BoardDetailPage = () => {
	return (
		<Suspense fallback={<PageLoader/>}>
			<BoardDetailPageAsync/>
		</Suspense>
	)
}
