import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Sandbox/preview mode is supplied by the platform as BASE44_PREVIEW_MODE=1.
// It only relaxes file watching (bind mounts) and dev-server host acceptance.
const previewMode = process.env.BASE44_PREVIEW_MODE === '1'
const publicHostSuffix = process.env.BASE44_PUBLIC_HOST_SUFFIX
const sandboxHostDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN

// Vite >= 5.4.12 rejects requests whose Host header is not allow-listed.
// The preview proxy forwards `3000-<suffix>` as the Host, so extend the list
// with the sandbox wildcards only while preview mode is on.
const allowedHosts = previewMode
  ? [publicHostSuffix ? `.${publicHostSuffix}` : '', sandboxHostDomain ? `.${sandboxHostDomain}` : ''].filter(
      Boolean,
    )
  : undefined

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts,
    // Bind mounts on the sandbox do not emit inotify events reliably.
    watch: previewMode ? { usePolling: true, interval: 400 } : undefined,
    // The preview is served over https on 443 through a proxy.
    hmr: previewMode ? { clientPort: 443, protocol: 'wss' } : undefined,
    proxy: {
      '/api': {
        target: process.env.API_URL || 'http://api:4000',
        changeOrigin: true,
      },
    },
  },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1400,
  },
})
