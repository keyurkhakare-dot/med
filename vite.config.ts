import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves project sites from /REPOSITORY_NAME/. In Actions,
// GITHUB_REPOSITORY is provided as OWNER/REPOSITORY_NAME. User/organization
// sites (OWNER.github.io) and local development must use the domain root.
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const isUserOrOrgSite = Boolean(repositoryName?.endsWith('.github.io'))
const base = process.env.GITHUB_ACTIONS === 'true' && repositoryName && !isUserOrOrgSite
  ? `/${repositoryName}/`
  : '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})
