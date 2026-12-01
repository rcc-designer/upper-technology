import { defineConfig } from '@playwright/test';

const baseURL = process.env.TEST_BASE_URL || 'http://localhost:3000';
const executablePath = process.env.TEST_CHROMIUM_PATH;

export default defineConfig({
  testDir: './tests/browser',
  use: { baseURL, launchOptions: executablePath ? { executablePath } : undefined },
  projects: [375, 390, 768, 1024, 1440, 1920].map(width => ({
    name: `${width}px`,
    use: { viewport: { width, height: width < 600 ? 844 : 1000 } },
  })),
  reporter: [['list'], ['html', { open: 'never' }]],
  webServer: process.env.TEST_BASE_URL ? undefined : {
    command: 'npm run start',
    url: baseURL,
    reuseExistingServer: true,
    timeout: 60000,
  },
});
