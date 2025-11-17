<script setup lang="ts">
import { STORE } from '@/composables/kanbanStore';
</script>

<template>
	<div class="flex flex-col w-full h-full">
		<TheNavbar />
		<div class="flex-1 flex gap-4 px-3 overflow-x-auto">
			<Column v-for="column of STORE" :key="column.columnId" :column="column" />
		</div>
	</div>
</template>

<style></style>
