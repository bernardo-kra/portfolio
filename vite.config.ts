import { defineConfig, loadEnv } from 'vite'
import { secureEntryHtml } from './build/securityPolicy'
import { googleVerificationTag, writeSeoPages } from './build/seoPages'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'path'

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    {
      name: 'production-security-policy',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler(html) {
          const env = loadEnv(mode, process.cwd(), 'VITE_')
          const verified = googleVerificationTag(
            html,
            env.VITE_GOOGLE_SITE_VERIFICATION
          )
          return secureEntryHtml(
            verified,
            env.VITE_BACKEND_URL || 'https://portfolio-backed-ll6j.onrender.com'
          )
        },
      },
    },
    {
      name: 'seo-static-pages',
      apply: 'build',
      async writeBundle(options) {
        await writeSeoPages(resolve(options.dir || 'dist'))
      },
    },
  ],
  base: '/',
  build: {
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
  },
  resolve: {
    alias: {
      '@src': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'src/components'),
      '@assets': resolve(__dirname, 'src/assets'),
      '@pages': resolve(__dirname, 'src/Pages'),
      '@theme': resolve(__dirname, 'src/components/theme'),
      '@hooks': resolve(__dirname, 'src/hooks'),
      '@context': resolve(__dirname, 'src/context'),
    },
  },
}))
