/** @type {import('tailwindcss').Config} */
const withMT = require("@material-tailwind/react/utils/withMT");

module.exports = withMT({
	content: ["./src/**/*.{js,jsx,ts,tsx}"],
	theme: {
		extend: {
      keyframes: {
        'gradient-xy': {
          '0%, 100%': { 'background-size': '400% 400%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
      },
      animation: {
        'gradient-xy': 'gradient-xy 15s ease infinite',
      },
},

		colors: {
			blueHover: "#EAF4FA",
			white: "#FBFBFB",
			black: "#000000",
			borderGray: "#DADADA",
			apple: "#9ECA59",
			biblue: "#3D81AC",
			default: "#f0f2f5",
			statgreen: "#85C323",
			statred: "#E35E5E",
			button: "#61B378",
		},
		screens: {
			xs: "200px",
			// => @media (min-width: 640px) { ... }

			sm: "600px",
			// => @media (min-width: 640px) { ... }

			md: "898px",
			// => @media (min-width: 768px) { ... }

			lg: "1024px",
			// => @media (min-width: 1024px) { ... }

			xl: "1280px",
			// => @media (min-width: 1280px) { ... }

			"2xl": "1536px",
			// => @media (min-width: 1536px) { ... }
		},
	},
	plugins: [
		require("tailwind-scrollbar-hide"),
		// ...
	],
});
