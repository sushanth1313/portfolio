import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@three': path.resolve(__dirname, 'src/three'),
      '@data': path.resolve(__dirname, 'src/data'),
      '@animations': path.resolve(__dirname, 'src/animations'),
      '@hooks': path.resolve(__dirname, 'src/hooks'),
      '@styles': path.resolve(__dirname, 'src/styles'),
      '@assets': path.resolve(__dirname, 'src/assets'),
    },
  },
  build: {
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    cssCodeSplit: true,
    modulePreload: {
      resolveDependencies: (_url, deps) =>
        deps.filter(
          (dep) =>
            !dep.includes('three-core') &&
            !dep.includes('r3f-ecosystem') &&
            !dep.includes('ArchitecturalScene')
        ),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('preload-helper')) return 'react-vendor';
          if (id.includes('node_modules/three/')) return 'three-core';
          if (
            id.includes('node_modules/@react-three/fiber') ||
            id.includes('node_modules/@react-three/drei')
          ) {
            return 'r3f-ecosystem';
          }
          if (
            id.includes('node_modules/framer-motion') ||
            id.includes('node_modules/gsap')
          ) {
            return 'motion-libs';
          }
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/')
          ) {
            return 'react-vendor';
          }
        },
      },
    },
  },
  assetsInclude: ['**/*.glb', '**/*.gltf', '**/*.hdr'],
});
