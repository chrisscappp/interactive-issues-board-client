export const enum ApiMessage {
	// Auth
	TOKEN_ERROR='token_error',
	INVALID_TOKEN='invalid_token',
	ACCESS_TOKEN_NOT_FOUND='access_token_not_found',
	REFRESH_TOKEN_NOT_FOUND='refresh_token_not_found',
	REFRESH_TOKEN_SUCCESS='refresh_token_success',
	AUTH_ERROR='auth_error',
	AUTH_SUCCESS='auth_success',
	EXISTING_USER='existing_user',
	USER_CREATED='user_created',

	// Users
	GET_USER='get_user',
	GET_USERS='get_users',
	USER_NOT_FOUND='user_not_found',
	USERS_NOT_FOUND='users_not_found',

	// Server
	EMPTY_DATA='empty_data',
	SERVER_ERROR='server_error'
}

export const apiMessages: OptionalRecord<ApiMessage, string> = {
	auth_error: 'Неверный логин или пароль',
	server_error: 'Непредвиденная ошибка. Попробуйте ещё раз',
	user_not_found: 'Пользователь не найден',
	users_not_found: 'Пользователи не найдены',
	existing_user: 'Пользователь с таким логином или почтой уже существует',
	empty_data: 'Данные не найдены'
}
