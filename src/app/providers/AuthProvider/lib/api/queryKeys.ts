export const authKeys = {
	user: ['user'] as const,
	auth: ['auth'] as const,
	register: ['register'] as const,
	authedUser: () => [...authKeys.user, ...authKeys.auth] as const
}
