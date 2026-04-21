import { fetchUserData, type IUser } from '@/entities/User'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { authKeys } from '../api/queryKeys'
import { type QueryOptionsT } from '@/shared/types/tanstackQuery'

export function useAuthedData(successCallback?: () => void, params: QueryOptionsT = {}) {
	
	const queryClient = useQueryClient()
	
	return useQuery<IUser>({
    	queryKey: authKeys.authedUser(),
		queryFn: () => fetchUserData(0, true).then((res) => {
			queryClient.setQueryData(authKeys.authedUser(), res)
			successCallback?.()

			return res
		}),
		...params
  	})
}
