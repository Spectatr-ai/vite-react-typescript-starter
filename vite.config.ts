import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
    build: {
        outDir: 'dist',
        chunkSizeWarningLimit: 512,
        rollupOptions: {
            input: './index.html',
            output: {
                manualChunks: {
                    // React core libraries
                    'react-vendor': ['react', 'react-dom', 'react-router-dom'],
                },
            },
        },
    },
    plugins: [react()],
    resolve: {
        preserveSymlinks: true,
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    server: {
        port: 4000,
        host: '0.0.0.0',
    },
});
