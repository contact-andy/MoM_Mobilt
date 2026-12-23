import { fireEvent, render, screen } from '@testing-library/react-native';

import { LoginScreen } from '../components/LoginScreen';
import { AuthError } from '../errors';

describe('LoginScreen', () => {
  it('validates required fields before calling sign in', async () => {
    const onSignIn = jest.fn(async () => undefined);
    await render(<LoginScreen onSignIn={onSignIn} />);

    await fireEvent.press(screen.getByTestId('login-submit'));

    expect(onSignIn).not.toHaveBeenCalled();
    expect(screen.getByText('Enter your username or email.')).toBeOnTheScreen();
    expect(screen.getByText('Enter your password.')).toBeOnTheScreen();
  });

  it('submits the trimmed identifier and clears the password on success', async () => {
    const onSignIn = jest.fn(async () => undefined);
    await render(<LoginScreen onSignIn={onSignIn} />);

    await fireEvent.changeText(screen.getByTestId('login-identifier'), '  officer@mines.gov.et ');
    await fireEvent.changeText(screen.getByTestId('login-password'), 'secret');
    await fireEvent.press(screen.getByTestId('login-submit'));

    expect(onSignIn).toHaveBeenCalledWith({
      identifier: 'officer@mines.gov.et',
      password: 'secret',
    });
    expect(screen.getByTestId('login-password').props.value).toBe('');
    expect(screen.queryByTestId('login-error')).toBeNull();
  });

  it('shows a safe authentication error, never the raw error text', async () => {
    const onSignIn = jest.fn(async () => {
      throw new AuthError('invalid-credentials', 'backend said token=abc for user x');
    });
    await render(<LoginScreen onSignIn={onSignIn} />);

    await fireEvent.changeText(screen.getByTestId('login-identifier'), 'officer');
    await fireEvent.changeText(screen.getByTestId('login-password'), 'wrong');
    await fireEvent.press(screen.getByTestId('login-submit'));

    expect(screen.getByTestId('login-error')).toBeOnTheScreen();
    expect(screen.getByText('The username or password is incorrect.')).toBeOnTheScreen();
    expect(screen.queryByText(/token=abc/)).toBeNull();
  });

  it('maps unexpected failures to a generic message without leaking details', async () => {
    const onSignIn = jest.fn(async () => {
      throw new Error('stack trace at auth.ts:42 password=secret');
    });
    await render(<LoginScreen onSignIn={onSignIn} />);

    await fireEvent.changeText(screen.getByTestId('login-identifier'), 'officer');
    await fireEvent.changeText(screen.getByTestId('login-password'), 'secret');
    await fireEvent.press(screen.getByTestId('login-submit'));

    expect(
      screen.getByText('Sign-in failed. Check your connection and try again.'),
    ).toBeOnTheScreen();
    expect(screen.queryByText(/stack trace|password=secret/)).toBeNull();
  });

  it('disables sign-in after an invalid submit', async () => {
    const onSignIn = jest.fn(async () => undefined);
    await render(<LoginScreen onSignIn={onSignIn} />);

    expect(screen.getByTestId('login-submit')).not.toBeDisabled();
    await fireEvent.press(screen.getByTestId('login-submit'));

    expect(screen.getByTestId('login-submit')).toBeDisabled();
    await fireEvent.press(screen.getByTestId('login-submit'));
    expect(onSignIn).not.toHaveBeenCalled();
  });

  it('toggles password visibility', async () => {
    await render(<LoginScreen onSignIn={jest.fn(async () => undefined)} />);
    expect(screen.getByTestId('login-password').props.secureTextEntry).toBe(true);

    await fireEvent.press(screen.getByRole('button', { name: 'Show password' }));
    expect(screen.getByTestId('login-password').props.secureTextEntry).toBe(false);

    await fireEvent.press(screen.getByRole('button', { name: 'Hide password' }));
    expect(screen.getByTestId('login-password').props.secureTextEntry).toBe(true);
  });

  it('labels mock authentication as development-only', async () => {
    await render(<LoginScreen onSignIn={jest.fn(async () => undefined)} mockMode />);
    expect(screen.getByTestId('login-mock-banner')).toBeOnTheScreen();
    expect(screen.getByText(/not production sign-in/i)).toBeOnTheScreen();
  });

  it('omits the mock banner for backend authentication', async () => {
    await render(<LoginScreen onSignIn={jest.fn(async () => undefined)} />);
    expect(screen.queryByTestId('login-mock-banner')).toBeNull();
  });

  it('has no registration or password-reset entry', async () => {
    await render(<LoginScreen onSignIn={jest.fn(async () => undefined)} />);
    expect(
      screen.queryByText(/sign up|register|create account|forgot password|reset password/i),
    ).toBeNull();
  });
});
