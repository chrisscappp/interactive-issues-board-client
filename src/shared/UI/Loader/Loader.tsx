import { classNames, type Mods } from '../../lib/functions/classNames/classNames'
import { memo } from 'react'
import './Loader.scss'

export type LoaderTheme = 'blue' | 'white'

type LoaderSize = {
	size_s: 'size_s',
	size_m: 'size_m',
	size_l: 'size_l',
	size_xl: 'size_xl'
}

interface LoaderProps {
	className?: string,
	theme?: LoaderTheme,
	size?: keyof LoaderSize
}

export const Loader = memo((props: LoaderProps) => {

	const {
		className,
		size='size_m',
		theme='blue'
	} = props
	
	const mods: Mods = {
		[`ui-loader__${theme}`]: true,
		[`ui-loader__${size}`]: true
	}

	return (
		<div className={classNames('ui-loader', mods, [className])}></div>
	)
})
