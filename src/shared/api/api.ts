import axios, { AxiosError } from 'axios'
import { ApiMessage } from '../consts/apiMessages'
import type { IErrorResponseData } from '../types/api'
import { ISSUES_AUTHED } from '../consts/localStorageKeys'

export const $api = axios.create({
	baseURL: '/api',
	headers: {},
	withCredentials: true
})

$api.interceptors.response.use(
	response => response,
  	async error => {
    	const originalRequest = error.config

    	if (error.response?.data?.detail === ApiMessage.ACCESS_TOKEN_NOT_FOUND && error.response.status === 401 &&
        !originalRequest._retry) {
      		originalRequest._retry = true

      		try {
        		const res = await $api.post('/auth/refresh')
        		
				if (res.data.message === ApiMessage.REFRESH_TOKEN_SUCCESS) {
       				return axios(originalRequest)
				}
      		} catch (refreshError) {
				const err = refreshError as AxiosError<IErrorResponseData>
				if (err.response?.data.detail === ApiMessage.REFRESH_TOKEN_NOT_FOUND && err.response.status === 401) {
					localStorage.removeItem(ISSUES_AUTHED)
					window.location.pathname = '/'
				}

        		return Promise.reject(refreshError)
      		}
   		}

    	return Promise.reject(error)
	}
)
