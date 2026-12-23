import { renderRouter, screen } from 'expo-router/testing-library';

describe('root route', () => {
  it('forwards into the application shell', async () => {
    const app = await renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl: '/' });
    expect(app.getPathname()).toBe('/');
    expect(screen.getByRole('header', { name: 'Dashboard' })).toBeOnTheScreen();
  });
});
