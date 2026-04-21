import { Suspense } from 'react'
import { RenderPopupByScreen } from '@/shared/UI/Popups'
import { RegisterByEmailFormAsync } from '../RegisterByEmailForm/RegisterByEmailForm.lazy'
import { Loader } from '@/shared/UI/Loader'

interface RegisterByEmailModalProps {
	className?: string,
	isOpen: boolean,
	onClose: () => void
}

export const RegisterByEmailModal = ({ className, isOpen, onClose }: RegisterByEmailModalProps) => {
	return (
		<RenderPopupByScreen
			className={className}
			isOpen={isOpen}
			onClose={onClose}
		>
			<Suspense fallback={<Loader/>}>
				<RegisterByEmailFormAsync
					onSuccess={onClose}
				/>
			</Suspense>
		</RenderPopupByScreen>
	)
}
