import { Checkbox, type CheckboxItem } from '@/shared/UI/Checkbox/Checkbox'
import { memo, useCallback } from 'react'
import { type Control, useController } from 'react-hook-form'

interface AgreePersonalDataProps {
	className?: string,
	
	// react hook form
	control: Control<{ isAgree: string }>
}

export const AgreePersonalData = memo((props: AgreePersonalDataProps) => {
	
	const {
		className,
		control
	} = props

	const { field, fieldState } = useController({
		name: 'isAgree',
		control,
		rules: {
			required: 'Поле является обязательным',
		}
	})

	const handleOnChange = useCallback((value: CheckboxItem<string>[]) => {
		field.onChange(value)
	}, [field])
	
	return (
		<Checkbox
			className={className}
			name="confidentional-agree"
			items={[{
				content: 'Я согласен(а) с политикой обработки персональных данных', 
				href: 'https://www.consultant.ru/document/cons_doc_LAW_61801/?ysclid=mlwiy41clb105274248',
				value: 'agree'
			}]}
			onChange={handleOnChange}
			error={fieldState.error?.message}
		/>
	)
})
