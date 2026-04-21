import { type IBaseResponse, type IErrorResponseData } from '@/shared/types/api'
import { type IUser } from '../../types/user'
import { $api } from '@/shared/api/api'
import { AxiosError } from 'axios'
import { apiMessages } from '@/shared/consts/apiMessages'

export interface FetchUserDataResponse extends IBaseResponse {
	data: IUser
}

export const fetchUserData = (userId: number, authed: boolean = false) => {
	const requestURL = authed ? '/auth/me' : `/users/${userId}`

	return $api.get<FetchUserDataResponse>(requestURL)
		.then((res) => res.data.data)
		.catch((e: unknown) => {
			const err = e as AxiosError<IErrorResponseData>
			if (err.response?.data.detail) {
				throw new Error(apiMessages[err.response.data.detail], { cause: e })
			}
			throw new Error(apiMessages['server_error'], { cause: e })
		})
}
