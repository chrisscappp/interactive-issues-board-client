import type { IUser } from '@/entities/User'
import type { IGeneral } from '@/shared/types/api'

export interface IBoard extends IGeneral {
	name: string,
	description?: string,
	ownerId: IGeneral['id'],
	participants?: IUser[],
	columns?: IBoardColumn[]
}

export interface IBoardColumn extends IGeneral {
	name: string,
	description?: string,
	issues?: IBoardIssue[]
}

export interface IBoardIssue extends IGeneral {
	boardId: IGeneral['id'],
	columnId: IGeneral['id'],
	participants?: IUser[],
	issuePoint: number,
	deadline: Date,
	isDone: boolean,
	notifications?: unknown // временно
}
