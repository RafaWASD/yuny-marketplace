import "./Card.css"
import { useGlobal } from '../context/GlobalContext';
import { Link } from 'react-router-dom';
import { getTagLabel } from '../utils/tagMapping';

interface ProductCardProps {
  id: number;
  image: string;
  name: string;
  description: string;
  price: number;
  tags?: string[];
}

export default function Card({ id, image, name, description, price, tags }: ProductCardProps) {
  const { addToCart } = useGlobal();
  const to = `/marketplace/${id}`;
  return (
    <div className="card">
  <Link to={to} className="block" aria-label={`Ver ${name}`}>
        <img src={image} alt={name} className="card-image" />
        <div className="card-content">
          <h2 className="card-title">{name}</h2>
          <p className="card-description" style={{ whiteSpace: 'pre-line' }}>{description}</p>
          {/* tags */}
          {Array.isArray(tags) && tags.length > 0 && (
            <div className="card-tags" aria-hidden>
              {tags.map((t) => (
                <span key={t} className="card-tag">{getTagLabel(t)}</span>
              ))}
            </div>
          )}
        </div>
      </Link>
      <div className="card-footer">
  <span className="card-price">{price.toLocaleString('en-US')} pontos</span>
        <button
          className="card-button"
          onClick={(e) => {
            e.stopPropagation();
            addToCart({ id, name, price, image, quantity: 1 });
          }}
        >
          Agregar
        </button>
      </div>
    </div>
  );
}
