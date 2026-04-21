import { AuthContext } from '@/shared/lib/context/AuthContext/AuthContext'
import { type ReactNode, useMemo, useState } from 'react'

interface AuthProviderProps {
	children: ReactNode
}

const AuthProvider = ({ children }: AuthProviderProps) => {

	const [userAuthed, setUserAuthed] = useState<boolean>()
	const [isAuth, setIsAuth] = useState<boolean>()

	const defaultProps = useMemo(() => ({
		userAuthed,
		isAuth,
		setUserAuthed,
		setIsAuth
	}), [isAuth, userAuthed])

	return (
		<AuthContext.Provider value={defaultProps}>
			{children}
		</AuthContext.Provider>
	)
}

export default AuthProvider
