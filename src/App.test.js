import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  // The test environment has no matchMedia. Reporting "reduced motion"
  // also keeps the canvas animation from starting.
  window.matchMedia = (query) => ({
    matches: query.includes('prefers-reduced-motion'),
    media: query,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
  });
});

test('shows every section of the portfolio', () => {
  render(<App />);

  ['Experience', 'Skills', 'Projects and Publications', 'Education', 'Let’s Connect'].forEach((name) => {
    expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument();
  });
});

test('links to the contact email and the resume', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: /priyankajawalka@gmail\.com/ }))
    .toHaveAttribute('href', 'mailto:priyankajawalka@gmail.com');

  screen.getAllByRole('link', { name: /resume/i }).forEach((link) => {
    expect(link.getAttribute('href')).toMatch(/PriyankaJawalkar_Resume\.pdf$/);
  });
});
