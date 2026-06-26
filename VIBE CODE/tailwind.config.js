/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'oceanic-noir': '#172836',
        'nocturnal-expedition': '#114C5A',
        'arctic-powder': '#F1F6F4',
        'mystic-mint': '#D9E8E2',
        'forsythia': '#FFC801',
        'deep-saffron': '#FF9932',
      },
      fontFamily: {
        // Configure JetBrains Mono for headings, numerical values, metrics, and timers
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        heading: ['"JetBrains Mono"', 'monospace'],
        // Configure Inter for body text, paragraphs, and standard interface labels
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      transitionDuration: {
        'hover-custom': '180ms',    // 150ms-200ms for general hover states and buttons
        'reflow-custom': '350ms',   // 300ms-400ms for layout reflows and container adjustments
      },
      transitionTimingFunction: {
        'ease-out-custom': 'cubic-bezier(0.16, 1, 0.3, 1)',   // Custom ease-out
        'ease-in-out-custom': 'cubic-bezier(0.4, 0, 0.2, 1)', // Custom ease-in-out
      },
    },
  },
  plugins: [],
}
