import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

jest.mock('./components/ScrollHero', () => ({
  __esModule: true,
  default: function MockScrollHero() {
    return <section id="home" data-testid="scroll-hero-mock" />;
  },
}));

test('renders portfolio shell', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByRole('banner')).toBeInTheDocument();
});
