import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import cmsPlugin from './cms-plugin.js';

export default defineConfig({
  plugins: [react({ jsxRuntime: 'automatic' }), cmsPlugin()],
  server: { watch: { ignored: ['**/cms-data/**'] } },
});
