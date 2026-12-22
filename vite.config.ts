import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1]

const isUserOrOrgSite = repository?.endsWith('.github.io')

const base =
  process.env.GITHUB_ACTIONS === 'true' && repository && !isUserOrOrgSite ? `/${repository}/` : '/'

export default defineConfig({
  base,

  plugins: [react(), tailwindcss()],

  test: {
    // Environnement navigateur
    environment: 'jsdom',

    // Configuration globale des tests
    setupFiles: ['./src/test/setup.ts'],

    // Emplacement des tests
    include: ['src/**/*.{test,spec}.{ts,tsx}'],

    // Nettoyage des mocks
    clearMocks: true,
    restoreMocks: true,
  },
})
