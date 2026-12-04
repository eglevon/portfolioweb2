import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: {
      include: /.+/,
      // Keep CSS Module class names readable (styles.isOpen === 'isOpen') so tests can assert on them.
      modules: { classNameStrategy: 'non-scoped' },
    },
  },
})
