import { classNames } from '@/shared/lib/functions/classNames/classNames'
import { memo, useCallback } from 'react'
import cls from './RegisterByEmailForm.module.scss'
import { HStack, VStack } from '@/shared/UI/Stack'
import { Text } from '@/shared/UI/Text'
import { Input } from '@/shared/UI/Input'
import { Button } from '@/shared/UI/Button'
import { useForm, type Control, type SubmitHandler } from 'react-hook-form'
import type { RegisterByEmailFormValues } from '../../lib/types/registerByEmail'
import { useAuth } from '@/app/providers/AuthProvider'
import { AgreePersonalData } from '@/entities/AgreePersonalData'
import { validateEmailRule } from '@/shared/consts/validateRules'
import { useNavigate } from '@tanstack/react-router'

interface RegisterByEmailFormProps {
	className?: string,
	onSuccess: () => void
}

const RegisterByEmailForm = memo((props: RegisterByEmailFormProps) => {
	
	const {
		className,
		onSuccess
	} = props

	const navigate = useNavigate()
	const { control, register, handleSubmit, formState: { errors }, getValues } = useForm<RegisterByEmailFormValues>()
	const { registerMutation: { mutateAsync, isPending, isError, error }} = useAuth()

	const onRegister: SubmitHandler<RegisterByEmailFormValues> = useCallback(async (data) => {
		const copyData = { ...data }
		delete copyData.isAgree
		delete copyData.repeatPassword
		
		const res = await mutateAsync(copyData)

		if (res.user) {
			onSuccess?.()
			navigate({ 
				to: '/profile/$profileid', 
				params: { profileid: res.user.id }
			})
		}
	}, [mutateAsync, navigate, onSuccess])
	
	return (
		<form onSubmit={handleSubmit(onRegister)}>
			<VStack className={classNames(cls.AuthByEmailForm, {}, [className])} gap="16">
				<Text
					title="Регистрация"
					weight="weight_bold"
				/>
				<Input
					label="Имя"
					placeholder="Иван"
					register={{...register('name', { required: 'Поле является обязательным' })}}
					error={errors.name?.message}
				/>
				<Input
					label="Фамилия"
					placeholder="Иванов"
					register={{...register('surname', { required: 'Поле является обязательным' })}}
					error={errors.surname?.message}
				/>
				<Input
					label="Email"
					placeholder="example@mail.ru"
					register={{...register('email', { 
						required: 'Поле является обязательным',
						pattern: validateEmailRule
					})}}
					error={errors.email?.message}
				/>
				<Input
					label="Логин (необязательно)"
					placeholder="login"
					register={{...register('login')}}
				/>
				<Input
					label="Пароль"
					placeholder="пароль"
					register={{...register('password', { required: 'Поле является обязательным' })}}
					error={errors.password?.message}
				/>
				<Input
					label="Повторите пароль"
					placeholder="пароль"
					register={{...register('repeatPassword', { 
						required: 'Поле является обязательным',
						validate: value => value === getValues('password') || 'Пароли не совпадают'
					})}}
					error={errors.repeatPassword?.message}
				/>
				<AgreePersonalData
					control={control as unknown as Control<{ isAgree: string }>}
				/>
				<HStack gap="12" align="center">
					<Button className={cls.btn} type="submit" loading={isPending}>
						Продолжить
					</Button>
					{isError && <Text text={error.message} theme="error" />}
				</HStack>
			</VStack>
		</form>
	)
})

export default RegisterByEmailForm
