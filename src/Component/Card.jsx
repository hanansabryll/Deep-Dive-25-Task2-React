import "../App.css";

function Card({ title, category, price, image }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <p className="category">{category}</p>
      <h3>{title.length > 20 ? title.slice(0, 25) + "..." : title}</h3>
      <p className="price">{price} $</p>
    </div>
  );
}

export default Card;
