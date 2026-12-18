/// <reference types="vitest" />

import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import svgr from 'vite-plugin-svgr';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';
import { configDefaults } from 'vitest/config';
import packageJson from './package.json' with { type: 'json' };

export default defineConfig({
  test: {
    coverage: {
      provider: 'istanbul',
      reporter: ['text', 'json', 'html'],
      enabled: true,
      exclude: [
        ...configDefaults.exclude,
        'src/stories/**',
        '.storybook/**',
        'tailwind.config.js',
        'storybook-static/**',
        '**/__test__/**',
      ],
    },
    globals: true,
    environment: 'jsdom',
    // Reuses one jsdom per worker instead of creating it for every test file
    pool: 'vmThreads',
    setupFiles: './setupTests.ts',
  },
  build: {
    lib: {
      entry: './src/index.ts',
      name: 'InternxtUI',
      fileName: (format) => `index.${format}.js`,
      formats: ['cjs', 'es'],
    },
    rollupOptions: {
      external: [...Object.keys(packageJson.peerDependencies), /^react\/.*/, /^react-dom\/.*/],
    },
    sourcemap: true,
    emptyOutDir: true,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [dts(), svgr(), cssInjectedByJsPlugin()],
});
