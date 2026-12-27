import { createContext, useContext, useState } from "react";

const CartContext = createContext();
export const sampleProducts = [
  { id: 1, name: "Laptop", price: 55000 },
  { id: 2, name: "Mobile", price: 25000 },
  { id: 3, name: "Headphones", price: 1500 },
  { id: 4, name: "Watch", price: 3000 }
];
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  // Add Product
  function addToCart(product) {
    const found = cart.find((item) => item.id === product.id);
    if (found) {
      const updatedCart = cart.map((item) => {
        if (item.id === product.id) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      });
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }
  // Remove Product
  function removeFromCart(id) {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  }
  // Change Quantity
  function changeQuantity(id, amount) {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: Math.max(1, item.quantity + amount)
        };
      }
      return item;
    });
    setCart(updatedCart);
  }
  // Total Items
  let totalItems = 0;
  cart.forEach((item) => {
    totalItems = totalItems + item.quantity;
  });
  // Total Price
  let totalPrice = 0;
  cart.forEach((item) => {
    totalPrice = totalPrice + item.price * item.quantity;
  });

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        changeQuantity,
        totalItems,
        totalPrice
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
