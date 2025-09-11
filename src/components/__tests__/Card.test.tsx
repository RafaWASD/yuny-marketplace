import { render, screen, fireEvent } from '@testing-library/react';
import Card from '../Card';

describe('Card', () => {
  const defaultProps = {
    image: '/images/airfryer.jpg',
    name: 'Air Fryer',
    description: 'Cocina saludable con aire caliente.',
    price: 3500,
    onAddToCart: jest.fn(),
  };

  it('renders product info', () => {
    render(<Card id={0} {...defaultProps} />);
    expect(screen.getByText('Air Fryer')).toBeInTheDocument();
    expect(screen.getByText('Cocina saludable con aire caliente.')).toBeInTheDocument();
  expect(screen.getByText('3500 pontos')).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('src', '/images/airfryer.jpg');
  });

  it('calls onAddToCart when button is clicked', () => {
    render(<Card id={0} {...defaultProps} />);
    const button = screen.getByRole('button', { name: /agregar/i });
    fireEvent.click(button);
    expect(defaultProps.onAddToCart).toHaveBeenCalled();
  });
});
