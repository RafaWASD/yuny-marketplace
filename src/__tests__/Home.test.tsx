import { render, screen, waitFor } from '@testing-library/react';
import Home from '../pages/Home';
import * as productsApi from '../api/products';
// react import not required due to automatic JSX transform

jest.mock('../api/products');

const mockProducts = [
  {
    id: 1,
    image: 'img1.jpg',
    name: 'Producto 1',
    description: 'Desc 1',
    price: 1000,
  },
  {
    id: 2,
    image: 'img2.jpg',
    name: 'Producto 2',
    description: 'Desc 2',
    price: 2000,
  },
];

describe('Home', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('muestra el estado de loading', async () => {
    (productsApi.fetchProducts as jest.Mock).mockReturnValue(new Promise(() => {}));
    render(<Home />);
    expect(screen.getByText(/cargando productos/i)).toBeInTheDocument();
  });

  it('muestra productos al cargar correctamente', async () => {
    (productsApi.fetchProducts as jest.Mock).mockResolvedValue(mockProducts);
    render(<Home />);
    await waitFor(() => {
      expect(screen.getByText('Producto 1')).toBeInTheDocument();
      expect(screen.getByText('Producto 2')).toBeInTheDocument();
    });
  });

  it('muestra mensaje de error si la API falla', async () => {
    (productsApi.fetchProducts as jest.Mock).mockRejectedValue(new Error('Error de red'));
    render(<Home />);
    await waitFor(() => {
      expect(screen.getByText(/error de red/i)).toBeInTheDocument();
    });
  });
});
