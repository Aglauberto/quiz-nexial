/// <reference types="vitest" />
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  if (command === 'build') {
    const pending = [
      ['VITE_CHECKOUT_URL', 'URL do checkout (o botão de compra ficará desabilitado)'],
      ['VITE_EVENT_DATE', 'data do evento'],
      ['VITE_EVENT_TIME', 'horário do evento'],
      ['VITE_EVENT_ADDRESS', 'endereço do evento'],
    ].filter(([key]) => !env[key]?.trim());
    if (pending.length) {
      console.warn('\n⚠️  Campos pendentes antes de publicar:');
      for (const [key, label] of pending) console.warn(`   - ${key}: ${label}`);
      console.warn('');
    }
  }

  return {
    plugins: [react()],
    test: { environment: 'node' },
  };
});
