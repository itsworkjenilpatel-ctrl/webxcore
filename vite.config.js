import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
    plugins: [react()],
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    // React runtime in its own chunk — cached across deployments
                    vendor: ['react', 'react-dom', 'react-router-dom'],
                },
            },
        },
    },
});
