function ProductList({ img, name, price, oldPrice, rating, category, onAdd }) {
  return (
    <div className="card">
      <span className="badge">{category}</span>
      <img src={img} alt={name} />
      <p className="rating">{rating}</p>
      <h3>{name}</h3>
      <p><del>Rs {oldPrice.toLocaleString()}</del> <b className="price"> Rs {price.toLocaleString()}</b></p>
      <button onClick={() => onAdd(name)}>Add to Cart 🛒</button>
    </div>
  );
}
export default ProductList;