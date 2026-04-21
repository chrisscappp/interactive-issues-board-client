import { classNames } from '../../lib/functions/classNames/classNames'
import cls from './CheckBox.module.scss'
import { Text } from '../Text/Text'
import { memo, useState, type ReactNode } from 'react'

export interface CheckboxItem<T> {
	content?: string,
	href?: string,
	value: T
}

interface CheckboxProps<T> {
	className?: string,
	onChange?: (value: CheckboxItem<T>[]) => void,
	items?: CheckboxItem<T>[],
	defaultActiveItems?: CheckboxItem<T>[],
	name: string,
	readonly?: boolean,
	additionalContent?: ReactNode,
	defaultChecked?: boolean,
	error?: string,
	label?: string
}

export const Checkbox = memo(<T extends string>(props: CheckboxProps<T>) => {

	const {
		className,
		items,
		onChange,
		name,
		defaultActiveItems,
		readonly=false,
		additionalContent,
		defaultChecked,
		error,
		label
	} = props

	const [activeItems, setActiveItems] = useState(defaultActiveItems ?? [])

	const handleOnChange = (item: CheckboxItem<T>) => () => {
		setActiveItems((prevState) => {
			const finded = prevState.find(i => i.value === item.value)
			if (finded) {
				const filteredItems = prevState.filter(i => i.value !== finded.value)
				onChange?.(filteredItems)

				return filteredItems
			} else {
				const newItems = [...prevState, item]
				onChange?.(newItems)

				return newItems
			}
		})
	}

	return (
		<div className={classNames(cls.CheckboxWrap, {}, [className])}>
			{label && <Text className={cls.label} text={label} size="size_sm" theme="secondary" weight="weight_bold" upperCase />}
			{items?.map((item) => {
				const checked = activeItems?.find((i) => i.value === item.value)
				return (
					<div 
						className={classNames(cls.wrap, {}, [])}
						key={`${name}-${item.value}`}
					>
						<input 
							className={cls.checkbox} 
							name={name} 
							type="checkbox" 
							value={item.value}
							disabled={readonly}
							onChange={handleOnChange?.(item)}
							checked={defaultChecked || !!checked}
						/>
						<Text 
							theme={error ? 'error' : 'primary'}
							text={item.content} 
							className={cls.checkboxText}
							size="size_s"
						/>
						{additionalContent}
					</div>
				)
			})}
		</div>
	)
})
