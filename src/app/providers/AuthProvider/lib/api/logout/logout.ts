import { $api } from '@/shared/api/api'
import { apiMessages } from '@/shared/consts/apiMessages'
import { type IBaseResponse, type IErrorResponseData } from '@/shared/types/api'
import { AxiosError } from 'axios'

export const logout = () => {
	return $api.post<IBaseResponse>('/auth/logout')
		.then((res) => res.data.message)
		.catch((e: unknown) => {
			const err = e as AxiosError<IErrorResponseData>
			if (err.response?.data.detail) {
				throw new Error(apiMessages[err.response.data.detail], { cause: e })
			}
			throw new Error(apiMessages['server_error'], { cause: e })
		})
}
