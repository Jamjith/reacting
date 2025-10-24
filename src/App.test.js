import { render, screen } from '@testing-library/react';
import App from './App';

test('renders GaiaMind title', () => {
  render(<App />);
  const title = screen.getByText(/GaiaMind: Twin AI Earth/i);
  expect(title).toBeInTheDocument();
});
