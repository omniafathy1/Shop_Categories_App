import { render, screen } from '@testing-library/react';
import App from './App';
import ShopContextProvider from './Context/ShopContext';

test('renders the shop page content', () => {
  render(
    <ShopContextProvider>
      <App />
    </ShopContextProvider>
  );

  expect(screen.getByText(/arrivals/i)).toBeInTheDocument();
});
