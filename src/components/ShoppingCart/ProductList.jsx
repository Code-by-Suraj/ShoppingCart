import { sampleProducts, useCart } from "../../contexts/CartContext";

function ProductList() {
  const { addToCart } = useCart();
  return (
    <div>
      <h3>Products</h3>
      {sampleProducts.map((product) => (
        <div className="card" key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>
          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
