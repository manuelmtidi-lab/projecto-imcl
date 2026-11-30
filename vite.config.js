import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/js/app.jsx'],
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
   server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    hmr: {
        host: '192.168.1.192',
    },
    cors: {
        origin: [
            'http://192.168.1.192:8000',
            'http://localhost:8000',
            'http://127.0.0.1:8000'
        ],
    },
},
});