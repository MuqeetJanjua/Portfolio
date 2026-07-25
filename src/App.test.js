import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio brand and hero headline', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /building digital/i })).toBeInTheDocument();
  expect(screen.getByText(/muqeet ahmad/i, { selector: '.footer-brand' })).toBeInTheDocument();
});
