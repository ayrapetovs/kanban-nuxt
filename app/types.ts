import type { z } from 'zod';
import type { columnSchema, taskSchema } from './schemas';

export type Column = z.infer<typeof columnSchema>;
export type Task = z.infer<typeof taskSchema>;

export enum TYPES {
	COLUMN = 'Колонка',
	TASK = 'Задача',
}

export enum ACTIONS {
	ADD_COLUMN = 'Добавить колонку',
	UPDATE_COLUMN = 'Изменить колонку',
	DELETE_COLUMN = 'Удалить колонку',
	ADD_TASK = 'Добавить задачу',
	UPDATE_TASK = 'Изменить задачу',
	DELETE_TASK = 'Удалить задачу',
}

export type TRANSFER_DATA = {
	type: TYPES;
	columnId?: Column['columnId'];
	taskId?: Task['taskId'];
};
