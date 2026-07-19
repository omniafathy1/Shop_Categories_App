import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Item from './Item';

test('renders the product image with accessible alt text', () => {
  render(
    <MemoryRouter>
      <Item id={1} name="Test Product" image="test.png" new_price={10} old_price={20} />
    </MemoryRouter>
  );

  expect(screen.getByRole('img', { name: /test product/i })).toBeInTheDocument();
});
