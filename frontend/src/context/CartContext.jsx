
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('skinpop-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const addToCart = (product) => {
    setCartItems((previousItems) => {
      const existingProduct = previousItems.find(
        (item) => item._id === product._id
      );

      let updatedCart;

      if (existingProduct) {
        updatedCart = previousItems.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [...previousItems, { ...product, quantity: 1 }];
      }

      localStorage.setItem('skinpop-cart', JSON.stringify(updatedCart));
      return updatedCart;
    });
  };

  const updateQuantity = (productId, change) => {
    setCartItems((previousItems) => {
      const updatedCart = previousItems
        .map((item) =>
          item._id === productId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0);

      localStorage.setItem('skinpop-cart', JSON.stringify(updatedCart));
      return updatedCart;
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((previousItems) => {
      const updatedCart = previousItems.filter(
        (item) => item._id !== productId
      );

      localStorage.setItem('skinpop-cart', JSON.stringify(updatedCart));
      return updatedCart;
    });
  };

  // Clear cart after successful order
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('skinpop-cart');
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
