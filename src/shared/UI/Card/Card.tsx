import { classNames, type Mods } from '../../lib/functions/classNames/classNames'
import cls from './Card.module.scss'
import { memo, type ReactNode } from 'react'

type PaddingSizeType = 's' | 'm' | 'l' | 'xl'
const paddingSize: Record<PaddingSizeType, string> = {
	's': cls.paddingS,
	'm': cls.paddingM,
	'l': cls.paddingL,
	'xl': cls.paddingXL
}

type CardTheme = {
	primary: 'primary',
	secondary: 'secondary', 
	tertiary: 'tertiary',
	surface: 'surface'
}

interface CardProps {
	className?: string,
	isHover?: boolean,
	showBorder?: boolean,
	padding?: PaddingSizeType,
	theme?: keyof CardTheme,
	children: ReactNode
}

export const Card = memo((props: CardProps) => {
	const {
		className,
		isHover,
		showBorder,
		padding='m',
		theme='primary',
		children
	} = props

	const mods: Mods = {
		[cls.hover]: isHover,
		[cls.showBorder]: showBorder,
		[cls[theme]]: true
	}
	
	return (
		<div className={classNames(cls.Card, mods, [className])}>
			<div className={classNames(cls.content, {}, [paddingSize[padding]])}>
				{children}
			</div>
		</div>
	)
})
