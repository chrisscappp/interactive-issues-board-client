import { $api } from '@/shared/api/api'
import { AxiosError } from 'axios'
import { apiMessages } from '@/shared/consts/apiMessages'
import type { IBaseResponse, IErrorResponseData } from '@/shared/types/api'
import type { CreateNewBoardFormValues } from '../../types/createNewBoard'
import type { IBoard } from '@/entities/Board'

interface CreateNewBoardData extends CreateNewBoardFormValues {
	ownerId: string | number
}

export interface CreateNewBoardResponse extends IBaseResponse {
	board: IBoard
}

export const createNewBoardAsync = async (data: CreateNewBoardData) => {
	try {
		const response = await $api.post<CreateNewBoardResponse>('/register', data)
		
		if (!response.data) {
			throw new Error(apiMessages['empty_data'])
		}

		return response.data
	} catch (e: unknown) {
		const err = e as AxiosError<IErrorResponseData>
		if (err.response?.data.message) {
			throw new Error(apiMessages[err.response.data.message])
		}
		throw new Error(apiMessages['server_error'])
	}
}
