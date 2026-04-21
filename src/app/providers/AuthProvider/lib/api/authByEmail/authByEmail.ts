import type { IUser } from '@/entities/User'
import { $api } from '@/shared/api/api'
import { apiMessages } from '@/shared/consts/apiMessages'
import { type IBaseResponse, type IErrorResponseData } from '@/shared/types/api'
import { AxiosError } from 'axios'

export interface AuthByEmailResponse extends IBaseResponse {
	user: IUser
}

export const authByEmail = (data: { login: string, password: string }) => {
	return $api.post<AuthByEmailResponse>('/auth/login', data)
		.then((res) => res.data)
		.catch((e: unknown) => {
			const err = e as AxiosError<IErrorResponseData>
			if (err.response?.data.detail) {
				throw new Error(apiMessages[err.response.data.detail], { cause: e })
			}
			throw new Error(apiMessages['server_error'], { cause: e })
		})
}
