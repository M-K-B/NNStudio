import { defineConfig } from 'vite'

export default defineConfig(({ command, mode }) => ({
  // Cloudflare serves both hostnames at the root, including direct support links.
  base: ['cloudflare', 'rightbudget'].includes(mode) ? '/' : command === 'build' ? './' : '/NNStudio/',
}))
