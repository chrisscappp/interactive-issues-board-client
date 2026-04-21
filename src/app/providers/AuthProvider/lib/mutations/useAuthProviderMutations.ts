import { useMutation, useQueryClient } from '@tanstack/react-query'
import { authByEmail, type AuthByEmailResponse } from '../api/authByEmail/authByEmail'
import { authKeys } from '../api/queryKeys'
import { logout } from '../api/logout/logout'
import { ApiMessage } from '@/shared/consts/apiMessages'
import { registerByEmailStart } from '../api/registerByEmail/registerByEmail'

export function useLoginMutation(successCallback?: () => void) {

	const queryClient = useQueryClient()
	
	return useMutation({
		mutationFn: authByEmail,
		onSuccess: (data: AuthByEmailResponse) => {
			queryClient.setQueryData(authKeys.authedUser(), data.user)
			successCallback?.()
			
			return data
		}
	})
}

export function useLogoutMutation(successCallback?: () => void) {
	
	const queryClient = useQueryClient()
	
	return useMutation({
		mutationFn: logout,
		onSuccess: (data: ApiMessage) => {	
			queryClient.setQueryData(authKeys.authedUser(), undefined)
			queryClient.removeQueries({ queryKey: authKeys.authedUser() })

			successCallback?.()

			return data
		}
	})
}

export function useRegisterMutation(successCallback?: () => void) {
	
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: registerByEmailStart,
		onSuccess: (data) => {
			queryClient.setQueryData(authKeys.authedUser(), data.user)
			successCallback?.()

			return data.user
		}
	})
}
