import { AppLink } from '@/shared/UI/AppLink'
import { Button } from '@/shared/UI/Button'
import { Card } from '@/shared/UI/Card'
import { VStack } from '@/shared/UI/Stack'
import { Text } from '@/shared/UI/Text'

const NotFoundPage = () => {

	return (
		<article>
			<Card theme="secondary" showBorder>
				<VStack gap="24" justify="center" align="center" max>
					<Text text="Страница с таким адресом не найдена :(" size="size_l"/>
					<AppLink to="/">
						<Button>
							На главную
						</Button>
					</AppLink>
				</VStack>
			</Card>
		</article>
	)
}

export default NotFoundPage
