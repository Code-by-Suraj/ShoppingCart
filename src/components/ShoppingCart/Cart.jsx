import { useCart } from "../../contexts/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    changeQuantity,
    totalItems,
    totalPrice
  } = useCart();

  return (
    <div>
      <h3>Shopping Cart ({totalItems} items)</h3>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>
            <button onClick={() => changeQuantity(item.id, -1)}>
              -
            </button>
            <span> Quantity: {item.quantity} </span>
            <button onClick={() => changeQuantity(item.id, 1)}>
              +
            </button>
            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        ))
      )}
      <h3>Total Price: ₹{totalPrice}</h3>
    </div>
  );
}

export default Cart;
