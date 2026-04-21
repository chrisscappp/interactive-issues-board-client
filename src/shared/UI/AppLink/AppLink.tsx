import { Link } from '@tanstack/react-router'
import { memo, type ReactNode } from 'react'
import cls from './AppLink.module.scss'
import { classNames } from '@/shared/lib/functions/classNames/classNames'
import type { NavbarRoutesPath } from '@/shared/config/router/types'

interface AppLinkProps {
	className?: string,
	to: NavbarRoutesPath,
	children: ReactNode
}


export const AppLink = memo(({ className, to, children }: AppLinkProps) => {
	return (
		<Link 
			className={classNames(cls.AppLink, {}, [className])}
			to={to} 
			activeProps={{ className: cls.linkActive }}
		>
			{children}
		</Link>
	)
})
