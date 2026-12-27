import ShoppingCart from "./components/ShoppingCart/ShoppingCart";
import { CartProvider } from "./contexts/CartContext";
import "./App.css";

export default function App() {
  return (
    <CartProvider>
      <header className="app-header">
        <h1>Shopping Cart</h1>
        <p>Global cart state powered by React Context</p>
      </header>
      <main className="page">
        <ShoppingCart />
      </main>
    </CartProvider>
  );
}
