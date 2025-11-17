import { z } from 'zod';

export const taskFormSchema = z.object({
	name: z.string().min(1, 'Введите название').default(''),
	description: z.string().min(1, 'Описаниие обязательно').default(''),
});

export const taskSchema = taskFormSchema.merge(
	z.object({
		taskId: z.string(),
	}),
);

export const columnFormSchema = z.object({
	name: z.string().min(1, 'Введите название').default(''),
});

export const columnSchema = columnFormSchema.merge(
	z.object({
		columnId: z.string(),
		tasks: z.array(taskSchema),
	}),
);
