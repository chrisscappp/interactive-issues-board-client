import { classNames } from '@/shared/lib/functions/classNames/classNames'
import { memo, useCallback } from 'react'
import cls from './AuthByEmailForm.module.scss'
import { HStack, VStack } from '@/shared/UI/Stack'
import { Text } from '@/shared/UI/Text'
import { Input } from '@/shared/UI/Input'
import { Button } from '@/shared/UI/Button'
import { Link } from '@tanstack/react-router'
import { useForm, type SubmitHandler } from 'react-hook-form'
import type { AuthByEmailFormValues } from '../../lib/types/authByEmail'
import { ForgetPasswordSearchMode } from '@/feautures/ForgetPassword'
import { useAuth } from '@/app/providers/AuthProvider'

interface AuthByEmailFormProps {
	className?: string,
	onSuccess: () => void
}

const AuthByEmailForm = memo((props: AuthByEmailFormProps) => {
	
	const {
		className,
		onSuccess
	} = props

	const { register, handleSubmit, formState: { errors } } = useForm<AuthByEmailFormValues>()
	const { loginMutation: { mutateAsync, isPending, isError, error } } = useAuth()

	const onAuth: SubmitHandler<AuthByEmailFormValues> = useCallback(async (data) => {
		const res = await mutateAsync(data)
		if (res.user) {
			onSuccess()
		}
	}, [mutateAsync, onSuccess])
	
	return (
		<form onSubmit={handleSubmit(onAuth)}>
			<VStack className={classNames(cls.AuthByEmailForm, {}, [className])} gap="16">
				<Text
					title="Авторизация"
					weight="weight_bold"
				/>
				<Input
					label="Email/Login"
					placeholder="example@mail.ru"
					register={{...register('login', { required: 'Поле является обязательным' })}}
					error={errors.login?.message}
				/>
				<VStack gap='8' max>
					<Input
						label="Пароль"
						placeholder="пароль"
						type="password"
						register={{...register('password', { required: 'Поле является обязательным' })}}
						error={errors.password?.message}
					/>
					<Link
						className={cls.forgetPassword} 
						to='/forgetPassword'
						search={{ mode: ForgetPasswordSearchMode.BASE }}
						target="_blank"
					>
						<Text
							theme="blue"
							size="size_s"
							text="забыли пароль?"
						/>
					</Link>
				</VStack>
				<HStack gap="12" align="center" >
					<Button 
						size="size_s" 
						loading={isPending} 
						type="submit"
					>
						Войти
					</Button>
					{isError && <Text text={error.message} size="size_s" theme="error"/>}
				</HStack>
			</VStack>
		</form>
	)
})

export default AuthByEmailForm
