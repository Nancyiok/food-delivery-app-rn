/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{js,jsx,ts,tsx}'],
	presets: [require('nativewind/preset')],
	theme: {
		extend: {
			colors: {
				primary: '#16a34a',
				'on-primary': '#ffffff',
				surface: '#ffffff',
				foreground: '#111827',
				muted: '#374151',
				line: '#d1d5db',
				placeholder: '#9ca3af',
				danger: '#ef4444'
			}
		}
	},
	plugins: []
}
