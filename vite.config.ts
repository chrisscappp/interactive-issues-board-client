import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import { tanstackRouter } from '@tanstack/router-vite-plugin'
import { analyzer } from 'vite-bundle-analyzer'

// Странная ошибка. на сборку не влияет
//@ts-ignore
export default defineConfig(async () => ({
	plugins: [
		tanstackRouter({
      		target: 'react',
      		autoCodeSplitting: true,
    	}),
		react(),
		svgr(),
		analyzer({
			analyzerPort: 3001,
			analyzerMode: 'server'
		})
	],
	resolve: {
		alias: [
			{ find: '@', replacement: '/src' }
		]
	},
	server: {
    	port: 3000,
    	proxy: {
      		'/api': {
        		target: 'http://localhost:8085',
        		changeOrigin: true,
        		secure: false,
      		}
    	}
  	},
	build: {
      	rollupOptions: {
        	treeshake: {
         		moduleSideEffects: 'no-external',
         		propertyReadSideEffects: false,
          		unknownGlobalSideEffects: false,
        	},
        	output: {
          		manualChunks: {
            		'tanstack-vendor': ['@tanstack/react-query', '@tanstack/react-router'],
            		'ui-vendor': ['@headlessui/react'],
          		}
        	}
    	},
    	minify: 'esbuild',
    	terserOptions: {
        	compress: {
          		drop_console: true,
          		drop_debugger: true,
          		pure_funcs: ['console.log']
        	}
      	},
      	chunkSizeWarningLimit: 400, // ungzip 400kb
    },
	clearScreen: false
}))
