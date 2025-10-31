import { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {

  const [cartItem, setCartItem] = useState([]);

  const addToCart = (product) => {
    if (!product["quantity"]) {
      product["quantity"] = 1;
    }

    setCartItem([...cartItem, product]);
    toast.success("Product it added to cart!");
  };

  const updateQuantity = (cartItems, productId, action) => {
    let cartData = cartItems
      .map((item) => {
        if (item.id == productId) {
          let newUnit = item.quantity;
          if (action === "increase") {
            newUnit = newUnit + 1;
          } else if (action === "decrease") {
            newUnit = newUnit - 1;
          }
          return newUnit > 0 ? { ...item, quantity: newUnit } : null;
        }
        return item;
      })
      .filter((item) => item != null); //remove item quantity 0
    setCartItem(cartData);
    toast.success("Product quantity updated!");
  };

  const deleteItem = (productId) => {
    setCartItem(cartItem.filter((item) => item.id != productId));
    toast.success("Product deleted from cart!");
  };

  return (
    <CartContext.Provider value={{ cartItem, setCartItem, addToCart, updateQuantity, deleteItem }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
