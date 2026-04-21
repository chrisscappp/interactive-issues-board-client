import { 
	type ChangeEvent, 
	type CSSProperties, 
	type FocusEvent, 
	type TextareaHTMLAttributes, 
	memo, 
	useMemo
} from 'react'
import cls from './Textarea.module.scss'
import type { UseFormRegisterReturn } from 'react-hook-form'
import { HStack, VStack } from '../Stack'
import { Text } from '../Text/Text'
import { classNames } from '../../lib/functions/classNames/classNames'

type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'value' | 'readOnly'>

interface AreaProps extends TextAreaProps {
	className?: string,
	value?: string,
	placeholder?: string,
	type?: string,
	onChange?: (value: string) => void,
	onBlur?: (e: FocusEvent<HTMLTextAreaElement>) => void,
	readonly?: boolean,
	autoFocus?: boolean,
	height?: number,
	width?: number,
	label?: string,

	// react hook form
	error?: string,
	register?: UseFormRegisterReturn
}

export const Textarea = memo((props: AreaProps) => {
	
	const {
		className,
		value,
		readonly,
		onChange,
		onBlur,
		placeholder='Значение',
		height,
		width,
		label,
		error,
		register,
		...otherProps
	} = props

	const { 
		onBlur: registerOnBlur,
		onChange: registerOnChange,
		...restRegister
	} = register || {}

	const onChangeHandler = (e: ChangeEvent<HTMLTextAreaElement>) => {
		onChange?.(e.target.value)
		registerOnChange?.(e)
	}

	const onBlurDefault = (e: FocusEvent<HTMLTextAreaElement>) => {
		onBlur?.(e)
		registerOnBlur?.(e)
	}

	const styles = useMemo<CSSProperties>(() => {
		return {
			height: height || 140,
			width: width || '100%'
		}
	}, [height, width])
	
	return (
		<VStack className={classNames(cls.wrap, {}, [className])} gap="4" max>
			{(label || error) && (
				<HStack gap="8" align="center">
					{label && <Text className={cls.label} text={label} size="size_sm" theme="secondary" weight="weight_bold" upperCase />}
					{error && <Text text={error} size="size_sm" theme="error" upperCase />}
				</HStack>
			)}
			<textarea 
				className={classNames(cls.TextArea, {[cls.readonly]: readonly}, [className])}
				value={value}
				onBlur={onBlurDefault}
				onChange={onChangeHandler}
				readOnly={readonly}
				placeholder={placeholder}
				style={styles}
				{...restRegister}
        		{...otherProps}
			></textarea>
		</VStack>
	)
})
