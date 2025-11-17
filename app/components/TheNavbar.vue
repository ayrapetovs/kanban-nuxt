<template>
	<div>
		<div class="flex justify-between mb-5">
			<h1 class="title">Доска задач</h1>
			<button class="font-bold cursor-pointer" @click="isColumnModalActive = !isColumnModalActive">
				Добавить колонку
			</button>
		</div>
		<CommonModal
			:is-modal-active="isColumnModalActive"
			:heading="`${ACTIONS.ADD_COLUMN.split('_').join(' ')}`"
			@close-modal="isColumnModalActive = !isColumnModalActive"
		>
			<ColumnForm
				:action="ACTIONS.ADD_COLUMN"
				@close-modal="isColumnModalActive = !isColumnModalActive"
			/>
		</CommonModal>
	</div>
</template>
<script setup lang="ts">

import { ACTIONS } from '@/types';

const isColumnModalActive = ref(false);
</script>
