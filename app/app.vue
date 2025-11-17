<script setup lang="ts">
import '~/assets/styles/main.css';
</script>

<template>
	<div>
		<NuxtLayout>
			<main class="content">
				<div class="container">
					<NuxtPage
						:transition="{
							name: 'page',
							mode: 'out-in',
						}"
					/>
				</div>
			</main>
		</NuxtLayout>
	</div>
</template>
<style scoped>
div {
	font-family: 'Montserrat', sans-serif;
}

.page-enter-active,
.page-leave-active {
	transition: all 0.3s ease;
}
.page-enter-from,
.page-leave-to {
	opacity: 0;
}

.content {
	padding: 40px 0;
}

</style>
