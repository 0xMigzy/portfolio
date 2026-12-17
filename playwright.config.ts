import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3190';

export default defineConfig({
  testDir: './tests',
  use: { baseURL, channel: process.env.BROWSER_CHANNEL, reducedMotion: 'reduce' },
  webServer: { command: 'npm run start -- --hostname 127.0.0.1 --port 3190', url: baseURL },
});
