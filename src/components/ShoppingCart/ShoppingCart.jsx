import { useCart } from "../../contexts/CartContext";
import ProductList from "./ProductList";
import Cart from "./Cart";

function CartNavbar() {
  const { totalItems } = useCart();
  return (
    <div>
      <p>Cart Items: {totalItems}</p>
    </div>
  );
}

function ShoppingCart() {
  return (
    <section>
      <h2>Shopping Cart</h2>
      <CartNavbar />
      <ProductList />
      <Cart />
    </section>
  );
}

export default ShoppingCart;
