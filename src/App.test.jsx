import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('shows the company name', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Vertex Labs' })).toBeInTheDocument();
});
