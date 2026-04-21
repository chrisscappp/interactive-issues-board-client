import { createContext, type Dispatch, type SetStateAction } from 'react'

export interface IAuthContextProps {
	isAuth?: boolean,
	setIsAuth?: Dispatch<SetStateAction<boolean | undefined>>,
}

export const AuthContext = createContext<IAuthContextProps>({})
