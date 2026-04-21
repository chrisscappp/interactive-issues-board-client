import { classNames } from '@/shared/lib/functions/classNames/classNames'
import { memo, useCallback } from 'react'
import cls from './CreateNewBoard.module.scss'
import { VStack } from '@/shared/UI/Stack'
import { Text } from '@/shared/UI/Text'
import { Input } from '@/shared/UI/Input'
import { Button } from '@/shared/UI/Button'
import { useForm, type SubmitHandler } from 'react-hook-form'
import type { CreateNewBoardFormValues } from '../../lib/types/createNewBoard'
import { useMutation } from '@tanstack/react-query'
import { createNewBoardAsync } from '../../lib/services/createNewBoardAsync/createNewBoardAsync'
import { useNavigate } from '@tanstack/react-router'
import { useAuth } from '@/app/providers/AuthProvider'

interface CreateNewBoardFormProps {
	className?: string,
	onSuccess: () => void
}

const CreateNewBoardForm = memo((props: CreateNewBoardFormProps) => {
	
	const {
		className,
		onSuccess
	} = props

	const navigate = useNavigate()
	const { register, handleSubmit, formState: { errors } } = useForm<CreateNewBoardFormValues>()
	const { authData } = useAuth()
	const { mutate, isError, isPending, error } = useMutation({
		mutationFn: createNewBoardAsync,
		onSuccess: (data) => {
			onSuccess()
			navigate({ 
				to: '/boards/$boardid', 
				params: { boardid: String(data.board.id) }
			})
			// обновить данные для списка всех досок потом
			//queryClient.setQueryData([QueryKey.AUTH, QueryKey.USER], data.user)
		}
	})

	const onAuth: SubmitHandler<CreateNewBoardFormValues> = useCallback(async (data) => {
		if (authData?.id) {
			await mutate({ ...data, ownerId: authData?.id })
		}
	}, [authData?.id, mutate])
	
	return (
		<form onSubmit={handleSubmit(onAuth)}>
			<VStack className={classNames(cls.CreateNewBoardForm, {}, [className])} gap="16">
				<Text
					title="Новая доска"
					weight="weight_bold"
				/>
				<Input
					label="Название доски"
					register={{...register('name', { required: 'Поле является обязательным' })}}
					error={errors.name?.message}
				/>
				<Input
					label="Описание (по желанию)"
					register={{...register('description')}}
				/>
				{isError && <Text text={error.message} theme="error"/>}
				<Button loading={isPending} type="submit">
					Создать
				</Button>
			</VStack>
		</form>
	)
})

export default CreateNewBoardForm
