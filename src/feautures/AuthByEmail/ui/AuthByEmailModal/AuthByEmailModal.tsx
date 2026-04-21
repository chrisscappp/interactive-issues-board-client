import { Suspense } from 'react'
import { RenderPopupByScreen } from '@/shared/UI/Popups'
import { AuthByEmailFormAsync } from '../AuthByEmailForm/AuthByEmailForm.lazy'
import { Loader } from '@/shared/UI/Loader'

interface AuthByEmailModalProps {
	className?: string,
	isOpen: boolean,
	onClose: () => void
}

export const AuthByEmailModal = ({ className, isOpen, onClose }: AuthByEmailModalProps) => {
	return (
		<RenderPopupByScreen
			className={className}
			isOpen={isOpen}
			onClose={onClose}
		>
			<Suspense fallback={<Loader/>}>
				<AuthByEmailFormAsync
					onSuccess={onClose}
				/>
			</Suspense>
		</RenderPopupByScreen>
	)
}
