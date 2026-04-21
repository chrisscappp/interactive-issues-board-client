import { useAuth } from '@/app/providers/AuthProvider'
import { Card } from '@/shared/UI/Card'
import { useParams } from '@tanstack/react-router'

const ProfilePage = () => {

	const { profileid } = useParams({
		from: '/_authenticated/profile/$profileid'
	})

	const { authData } = useAuth()

	return (
		<article>
			<Card showBorder>
				{profileid === authData?.id ? 'its my profile' : 'its not my profile'}
			</Card>
		</article>
	)
}

export default ProfilePage
