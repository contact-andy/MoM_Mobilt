import { fireEvent, renderRouter, screen } from 'expo-router/testing-library';

async function renderApp(initialUrl = '/') {
  return renderRouter({ appDir: 'src/app', overrides: {} }, { initialUrl });
}

describe('authentication flow', () => {
  it('starts signed in with the development mock and reaches the dashboard', async () => {
    const app = await renderApp();
    expect(app.getPathname()).toBe('/');
    expect(screen.getByRole('header', { name: 'Dashboard' })).toBeOnTheScreen();
  });

  it('signs out to the login screen and back in', async () => {
    const app = await renderApp();

    await fireEvent.press(screen.getByTestId('drawer-log-out'));

    expect(app.getPathname()).toBe('/login');
    expect(screen.getByTestId('login-form')).toBeOnTheScreen();
    expect(screen.getByTestId('login-mock-banner')).toBeOnTheScreen();
    expect(screen.getByText(/signed out/i)).toBeOnTheScreen();

    await fireEvent.changeText(screen.getByTestId('login-identifier'), 'officer@mines.gov.et');
    await fireEvent.changeText(screen.getByTestId('login-password'), 'secret');
    await fireEvent.press(screen.getByTestId('login-submit'));

    expect(app.getPathname()).toBe('/');
    expect(screen.getByRole('header', { name: 'Dashboard' })).toBeOnTheScreen();
  });

  it('offers no registration, sign-up or password-reset entry', async () => {
    await renderApp();
    await fireEvent.press(screen.getByTestId('drawer-log-out'));

    expect(screen.queryByText(/sign up|register|create account/i)).toBeNull();
    expect(screen.queryByText(/forgot password|reset password/i)).toBeNull();
  });
});
