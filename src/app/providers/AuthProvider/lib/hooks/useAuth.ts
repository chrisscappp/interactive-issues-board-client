import { useContext } from 'react'
import { AuthContext } from '@/shared/lib/context/AuthContext/AuthContext'
import { ISSUES_AUTHED } from '@/shared/consts/localStorageKeys'
import { useLoginMutation, useLogoutMutation, useRegisterMutation } from '../mutations/useAuthProviderMutations'
import { useAuthedData } from '../queries/useAuthProviderQueries'

export function useAuth() {
	
	const authed = Boolean(JSON.parse(JSON.stringify(localStorage.getItem(ISSUES_AUTHED))))
	
	const { isAuth, setIsAuth } = useContext(AuthContext)

	const fetchAuthDataSuccess = () => {
		setIsAuth?.(true)
	}
	const fetchAuthDataQuery = useAuthedData(fetchAuthDataSuccess, { 
		retry: false,
		enabled: authed
	})

	const loginSuccess = () => {
		setIsAuth?.(true)
		localStorage.setItem(ISSUES_AUTHED, JSON.stringify(true))
	}
	const loginMutation = useLoginMutation(loginSuccess)

	const registerSuccess = () => {
		setIsAuth?.(true)
		localStorage.setItem(ISSUES_AUTHED, JSON.stringify(true))
	}
	const registerMutation = useRegisterMutation(registerSuccess)

	const logoutSuccess = () => {
		setIsAuth?.(false)
		localStorage.removeItem(ISSUES_AUTHED)
	}
	const logoutMutation = useLogoutMutation(logoutSuccess)

	return {
		loginMutation,
		registerMutation,
		logoutMutation,
		authData: fetchAuthDataQuery.data,
		initAuth: authed ? isAuth : true
	}
}

export type UseAuthHookType = ReturnType<typeof useAuth>
