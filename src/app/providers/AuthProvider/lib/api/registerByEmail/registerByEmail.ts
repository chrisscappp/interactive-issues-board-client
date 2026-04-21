import { type IUser } from '@/entities/User'
import { type RegisterByEmailFormValues } from '@/feautures/RegisterByEmail'
import { $api } from '@/shared/api/api'
import { apiMessages } from '@/shared/consts/apiMessages'
import { type IBaseResponse, type IErrorResponseData } from '@/shared/types/api'
import { AxiosError } from 'axios'

interface RegisterByEmailStartResponse extends IBaseResponse {
	user: IUser
}
export const registerByEmailStart = (data: Omit<RegisterByEmailFormValues, 'repeatPassword' | 'isAgree'>) => {
	return $api.post<RegisterByEmailStartResponse>('/auth/register', data)
		.then((res) => res.data)
		.catch((e: unknown) => {
			const err = e as AxiosError<IErrorResponseData>
			if (err.response?.data.detail) {
				throw new Error(apiMessages[err.response.data.detail], { cause: e })
			}
			throw new Error(apiMessages['server_error'], { cause: e })
		})
}

interface RegisterByEmailFinishResponse extends IBaseResponse {
	user: IUser
}
export const registerByEmailFinish = (token: string) => {
	return $api.post<RegisterByEmailFinishResponse>('/auth/register/finish', { token })
		.then((res) => res.data)
		.catch((e: unknown) => {
			const err = e as AxiosError<IErrorResponseData>
			if (err.response?.data.detail) {
				throw new Error(apiMessages[err.response.data.detail], { cause: e })
			}
			throw new Error(apiMessages['server_error'], { cause: e })
		})
}
