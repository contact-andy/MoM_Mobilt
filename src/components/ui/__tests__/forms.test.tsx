import { fireEvent, render, screen } from '@testing-library/react-native';

import { TextField } from '../TextField';

describe('TextField', () => {
  it('associates the visible label with the input', async () => {
    await render(
      <TextField label="Email" value="" onChangeText={jest.fn()} placeholder="Enter your email" />,
    );
    expect(screen.getByLabelText('Email')).toBeOnTheScreen();
    expect(screen.getByPlaceholderText('Enter your email')).toBeOnTheScreen();
  });

  it('reports typed text', async () => {
    const onChangeText = jest.fn();
    await render(<TextField label="Email" value="" onChangeText={onChangeText} />);
    await fireEvent.changeText(screen.getByLabelText('Email'), 'officer@mines.gov.et');
    expect(onChangeText).toHaveBeenCalledWith('officer@mines.gov.et');
  });

  it('marks the field invalid and shows the error message', async () => {
    await render(
      <TextField label="Email" value="bad" onChangeText={jest.fn()} error="Enter a valid email" />,
    );
    expect(screen.getByText('Enter a valid email')).toBeOnTheScreen();
    expect(screen.getByLabelText('Email')).toHaveProp('aria-invalid', true);
  });

  it('shows helper text when there is no error', async () => {
    await render(
      <TextField
        label="Password"
        value=""
        onChangeText={jest.fn()}
        helperText="At least 8 characters"
      />,
    );
    expect(screen.getByText('At least 8 characters')).toBeOnTheScreen();
    expect(screen.getByLabelText('Password')).toHaveProp('aria-invalid', false);
  });

  it('masks the value and toggles visibility for secure fields', async () => {
    await render(<TextField label="Password" value="secret" onChangeText={jest.fn()} secure />);
    expect(screen.getByLabelText('Password')).toHaveProp('secureTextEntry', true);
    await fireEvent.press(screen.getByRole('button', { name: 'Show password' }));
    expect(screen.getByLabelText('Password')).toHaveProp('secureTextEntry', false);
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeOnTheScreen();
  });

  it('disables editing when disabled', async () => {
    await render(<TextField label="Region" value="Oromia" onChangeText={jest.fn()} disabled />);
    expect(screen.getByLabelText('Region')).toHaveProp('editable', false);
  });
});
