import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
/* Configures the React section and forwards the API requests to the Express server on port 3001 */
export default defineConfig({plugins:[react()],server:{proxy:{'/api':'http://localhost:3001'}}});