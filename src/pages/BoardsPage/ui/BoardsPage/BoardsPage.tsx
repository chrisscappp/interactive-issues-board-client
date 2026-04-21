import { useAuth } from '@/app/providers/AuthProvider'
import { Card } from '@/shared/UI/Card'

const BoardsPage = () => {

	const { authData } = useAuth()

	return (
		<article>
			<Card showBorder>
				Boards for user {authData?.id}
			</Card>
		</article>
	)
}

export default BoardsPage
