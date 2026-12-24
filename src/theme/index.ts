import { extendTheme } from 'native-base';

export const BaseTheme = extendTheme({
	components: {
		Text: {
			defaultProps: 
			{
				fontSize: 'lg',
			},
		},
	},
	colors: {
		Green: {
			50: '#f0fdf4',
			100: '#dcfce7',
			200: '#bbf7d0',
			300: '#86efac',
			400: '#4ade80',
			500: '#22c55e',
			600: '#16a34a',
			700: '#15803d',
			800: '#166534',
			900: '#14532d',
		},
	},
	Pressable: {
		cursor: 'pointer',
	},
    config: {
		// Changing initialColorMode to 'dark'
		initialColorMode: 'light',
	},

});