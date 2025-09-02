import "./Card.css"
import { useGlobal } from '../context/GlobalContext';

interface ProductCardProps {
  id: number;
  image: string;
  name: string;
  description: string;
  price: number;
}

export default function Card({ id, image, name, description, price }: ProductCardProps) {
  const { addToCart } = useGlobal();
  return (
    <div className="card">
      <img src={image} alt={name} className="card-image" />
      <div className="card-content">
        <h2 className="card-title">{name}</h2>
        <p className="card-description">{description}</p>
        <div className="card-footer">
          <span className="card-price">${price}</span>
          <button
            className="card-button"
            onClick={() => addToCart({ id, name, price, image, quantity: 1 })}
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}
