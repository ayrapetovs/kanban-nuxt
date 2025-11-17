// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	app: {
		pageTransition: {
			name: 'page',
			mode: 'out-in',
		},
	},
	components: [
		{
			path: '~/components',
		},
	],
	css: ['~/assets/styles/main.css'],
	vite: {
		plugins: [tailwindcss()],
	},
	icon: {
		customCollections: [
			{
				prefix: 'icons',
				dir: './app/assets/icons',
			},
		],
	},
	modules: [
		'@nuxt/eslint',
		'@nuxt/fonts',
		'@nuxt/hints',
		'@nuxt/icon',
		'@nuxt/image',
		'@nuxt/scripts',
		'@vee-validate/nuxt',
		'@vueuse/nuxt',
	],
});
