import { classNames } from '@/shared/lib/functions/classNames/classNames'
import { Card } from '@/shared/UI/Card'
import { HStack, VStack } from '@/shared/UI/Stack'
import { memo, useCallback, useState } from 'react'
import { Text } from '@/shared/UI/Text'
import { Input } from '@/shared/UI/Input'
import { Textarea } from '@/shared/UI/Textarea'
import { Button } from '@/shared/UI/Button'
import type { ForgetPasswordBaseFormValues } from '../../lib/types/forgetPassword'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { forgetPasswordStartAsync } from '../../lib/services/forgetPasswordStart/forgetPasswordStart'
import { validateEmailRule } from '@/shared/consts/validateRules'

interface ForgetPasswordBaseProps {
	className?: string
}

export const ForgetPasswordBase = memo(({ className }: ForgetPasswordBaseProps) => {

	const { register, handleSubmit, formState: { errors }, getValues } = useForm<ForgetPasswordBaseFormValues>()
	const { mutate, isError, isPending, error } = useMutation({
		mutationFn: forgetPasswordStartAsync,
		onSuccess: () => {
			setIsForgetStart(true)
		}
	})
	const [isForgetStart, setIsForgetStart] = useState(false)

	const onForgetPassword: SubmitHandler<ForgetPasswordBaseFormValues> = useCallback((data) => {
		mutate(data)
	}, [mutate])

	if (isForgetStart) {
		return (
			<Card className={classNames('', {}, [className])} showBorder>
				<VStack gap="16" max>
					<Text title="Забыли пароль?" weight="weight_bold"/>
					<Text 
						text={`На почту ${getValues('email')} было отправлено письмо с подтверждением о смене пароля.\n\nЕсли вы не увидели письмо, посмотрите в папке "Спам" или "Рассылки"`} 
						textPre
					/>
				</VStack>
			</Card>
		)
	}

	return (
		<Card className={classNames('', {}, [className])} showBorder>
			<form onSubmit={handleSubmit(onForgetPassword)}>
				<VStack gap="20" max>
					<Text title="Забыли пароль?" weight="weight_bold"/>
					<VStack gap="16" max>
						<Input 
							label="Email"
							placeholder="example@mail.ru"
							register={{...register('email', { 
								required: 'Поле является обязательным',
								pattern: validateEmailRule
							})}}
							error={errors.email?.message}
						/>
						<Textarea
							label="Комментарий (при желании)"
							placeholder="Опишите проблему"
							register={{...register('comment')}}
						/>
					</VStack>
					<HStack gap="12">
						<Button type="submit" size="size_s" loading={isPending}>
							Отправить форму
						</Button>
						{isError && <Text text={error.message} size="size_s" theme="error" />}
					</HStack>
				</VStack>
			</form>
		</Card>
	)
})
