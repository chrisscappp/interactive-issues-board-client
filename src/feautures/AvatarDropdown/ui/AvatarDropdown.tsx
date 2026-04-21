import { useAuth } from '@/app/providers/AuthProvider'
import { Avatar } from '@/shared/UI/Avatar/Avatar'
import { Dropdown } from '@/shared/UI/Dropdown/Dropdown'
import { Text } from '@/shared/UI/Text/Text'
import { memo } from 'react'

interface AvatarDropdownProps {
	className?: string
}

export const AvatarDropdown = memo(({ className }: AvatarDropdownProps) => {
	
	const { authData, logoutMutation: { mutateAsync } } = useAuth()

	if (!authData) {
		return null
	}

	return (
		<Dropdown
			className={className}
			name="navbar"
			button={<Avatar avatar={authData?.avatar} />}
			items={[
				{
					content: <Text text="Профиль"/>,
					href: '/profile/$profileid',
					params: { profileid: String(authData?.id) }
				},
				{
					content: <Text text="Доски"/>,
					href: '/boards'
				},
				{
					content: <Text text="Выйти"/>,
					onClick: () => mutateAsync()
				}
			]}
		/>
	)
})
