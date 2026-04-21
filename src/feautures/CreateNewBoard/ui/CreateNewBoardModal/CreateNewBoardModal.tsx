import { Suspense } from 'react'
import { RenderPopupByScreen } from '@/shared/UI/Popups'
import { Loader } from '@/shared/UI/Loader'
import { CreateNewBoardFormAsync } from '../CreateNewBoardForm/CreateNewBoardForm.async'

interface CreateNewBoardModalProps {
	className?: string,
	isOpen: boolean,
	onClose: () => void
}

export const CreateNewBoardModal = ({ className, isOpen, onClose }: CreateNewBoardModalProps) => {	
	return (
		<RenderPopupByScreen
			className={className}
			isOpen={isOpen}
			onClose={onClose}
		>
			<Suspense fallback={<Loader/>}>
				<CreateNewBoardFormAsync
					onSuccess={onClose}
				/>
			</Suspense>
		</RenderPopupByScreen>
	)
}
