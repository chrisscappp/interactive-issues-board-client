import { type AnyUseQueryOptions } from '@tanstack/react-query'

export type QueryOptionsT = Omit<AnyUseQueryOptions, 'queryKey'>
