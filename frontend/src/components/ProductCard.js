function ProductCard({ product }) {
  return (
    <div className="card shadow-sm">
      <img src={product.image} className="card-img-top" alt="" />
      <div className="card-body">
        <h5>{product.name}</h5>
        <p>₹{product.price}</p>
      </div>
    </div>
  );
}

export default ProductCard;