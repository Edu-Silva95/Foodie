import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(item) {
    setCartItems((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }

  function removeFromCart(id) {
    setCartItems((prev) => prev.filter((p) => p.id !== id));
  }

  function clearCart() {
    setCartItems([]);
  }

  function updateCartItemQuantity(id, newQuantity) {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        updateCartItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}


export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}

export default function AddToCartButton({ meal }) {
  const { addToCart } = useCart();
  const [message, setMessage] = useState('');

  function handleAddToCart() {
    addToCart({ id: meal.id, name: meal.name, price: meal.price });
    setMessage(`${meal.name} added to cart!`);
  }

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(''), 2000);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div className="relative inline-block">
      <button
        className="bg-yellow-400 text-black font-semibold py-2 px-4 rounded-lg mt-5 cursor-pointer hover:bg-yellow-600 shadow-md transform transition-transform duration-100 ease-out active:translate-y-1 active:scale-95 active:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
        onClick={handleAddToCart}
      >
        Add to cart
      </button>

      {message && (
        <div className="relative mt-4  mb-2 left-1/2 -translate-x-1/2 bg-black text-yellow-400 text-sm px-3 py-1 rounded-md shadow-lg animate-fade">
          {message}
        </div>
      )}
    </div>
  );
}
