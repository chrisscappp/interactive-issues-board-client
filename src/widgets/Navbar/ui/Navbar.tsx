import { memo } from 'react'
import cls from './Navbar.module.scss'
import { classNames } from '@/shared/lib/functions/classNames/classNames'
import { navbarConfig } from '../lib/consts/navbarConfig'
import { HStack } from '@/shared/UI/Stack'
import { Text } from '@/shared/UI/Text'
import { useAuth } from '@/app/providers/AuthProvider'
import { AvatarDropdown } from '@/feautures/AvatarDropdown'
import { DefaultButtons } from './DefaultButtons/DefaultButtons'
import { AppLink } from '@/shared/UI/AppLink'
import type { NavbarRoutesPath } from '@/shared/config/router/types'

interface NavbarProps {
	className?: string,
}

export const Navbar = memo(({ className }: NavbarProps) => {
	
	const { authData, initAuth } = useAuth()

	return (
		<nav className={classNames(cls.Navbar, {}, [className])}>
			<HStack gap="20" align="center" max>
				{Object.entries(navbarConfig).map(([to, title]) => (
					<AppLink
						key={to}
						to={to as NavbarRoutesPath}
					>
						<Text text={title} theme="invertedPrimary"/>
					</AppLink>
				))}
			</HStack>
			{initAuth && (
				<HStack gap="12">
					{authData ? <AvatarDropdown/> : <DefaultButtons/>}
				</HStack>
			)}
		</nav>
	)
})
