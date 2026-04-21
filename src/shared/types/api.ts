import type { ApiMessage } from '../consts/apiMessages'

export interface IGeneral {
	id: string,
	createdAt: Date,
	updatedAt: Date
}

export interface IBaseResponse {
	message: ApiMessage
}

export interface IErrorResponseData {
	detail: ApiMessage
}
