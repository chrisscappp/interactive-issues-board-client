import { memo } from 'react'
import cls from './Avatar.module.scss'
import { classNames } from '../../lib/functions/classNames/classNames'
import { AppImage } from '../AppImage/AppImage'
import { Skeleton } from '../Skeleton/Skeleton'

type AvatarSize = {
	size_s: 'size_s',
	size_m: 'size_m',
	size_l: 'size_l',
	size_xl: 'size_xl'
}

interface AvatarProps {
	className?: string,
	avatar?: string,
	size?: keyof AvatarSize,
	alt?: string
}

const defSrc = 'https://steamuserimages-a.akamaihd.net/ugc/5112180131487327452/50B407366450351DC0CA8BE714805810DC8EC6B1/?imw=512&amp;imh=512&amp;ima=fit&amp;impolicy=Letterbox&amp;imcolor=%23000000&amp;letterbox=true'

export const Avatar = memo((props: AvatarProps) => {
	
	const {
		avatar=defSrc,
		className,
		size='size_m',
		alt='avatar'
	} = props
	
	return (
		<AppImage
			className={classNames(cls.Avatar, {[cls[size]]: true}, [className])}
			src={avatar} 
			alt={alt}
			fallback={
				<Skeleton
					width="50px"
					height="50px"
					border="50%"
				/>
			}
		/>
	)
})
