import { AuthByEmailModal } from '@/feautures/AuthByEmail'
import { RegisterByEmailModal } from '@/feautures/RegisterByEmail'
import { Button } from '@/shared/UI/Button'
import { memo, useCallback, useState } from 'react'

export const DefaultButtons = memo(() => {
	
	const [isOpenAuthModal, setIsOpenAuthModal] = useState(false)
	const [isOpenRegisterModal, setIsOpenRegisterModal] = useState(false)

	const onOpenAuthModal = useCallback(() => {
		setIsOpenAuthModal(true)
	}, [])

	const onCloseAuthModal = useCallback(() => {
		setIsOpenAuthModal(false)
	}, [])

	const onOpenRegisterModal = useCallback(() => {
		setIsOpenRegisterModal(true)
	}, [])

	const onCloseRegisterModal = useCallback(() => {
		setIsOpenRegisterModal(false)
	}, [])

	return (
		<>
			<Button onClick={onOpenAuthModal} theme="outlineInverted" size="size_s">Войти</Button>
			<Button onClick={onOpenRegisterModal} theme="backgroundInverted" size="size_s">Регистрация</Button>
			{isOpenAuthModal && (
				<AuthByEmailModal
					isOpen={isOpenAuthModal}
					onClose={onCloseAuthModal}
				/>
			)}
			{isOpenRegisterModal && (
				<RegisterByEmailModal
					isOpen={isOpenRegisterModal}
					onClose={onCloseRegisterModal}
				/>
			)}
		</>
		
	)
})
