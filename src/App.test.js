import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material';
import theme from './theme';
import App from './App';

test('renders the hero heading', () => {
  render(<ThemeProvider theme={theme}><App /></ThemeProvider>);
  expect(screen.getByRole('heading', { level: 1, name: /Mary Grace Sio/i })).toBeInTheDocument();
});
