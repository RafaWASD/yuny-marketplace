import "./Card.css"
interface ProductCardProps {
  image: string;
  name: string;
  description: string;
  price: number;
  onAddToCart: () => void;
}

export default function Card({ image, name, description, price, onAddToCart }: ProductCardProps) {
  return (
    <div className="card">
      <img src={image} alt={name} className="card-image" />
      <div className="card-content">
        <h2 className="card-title">{name}</h2>
        <p className="card-description">{description}</p>
        <div className="card-footer">
          <span className="card-price">${price}</span>
          <button className="card-button" onClick={onAddToCart}>
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}
