import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { useCart } from './AddToCart';
import Checkout from './Checkout';

export default function Cart({ isOpen = false, onClose = () => {} }) {
  const { cartItems, removeFromCart, updateCartItemQuantity  } = useCart();
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousActiveRef = useRef(null);
  const [checkingOut, setCheckingOut] = useState(false);
  const [message, setMessage] = useState('');


  function proceedToCheckout() {
    if (cartItems.length > 0) setCheckingOut(true);
    else setMessage('Your cart is empty. Add some items before checking out.');
  }

  useEffect(() => {
    if (!isOpen) return;

    previousActiveRef.current = document.activeElement;
    closeBtnRef.current?.focus();

    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      previousActiveRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function onOverlayClick(e) {
    if (e.target === overlayRef.current) onClose();
  }

  return createPortal(
    <div
      ref={overlayRef}
      onMouseDown={onOverlayClick}
      className="fixed inset-0 flex justify-center items-center z-50 bg-black/50 backdrop-blur-sm"
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-yellow-100 p-6 rounded-lg shadow-lg w-11/12 max-w-md"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {checkingOut ? (
          <Checkout />
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-4 text-yellow-500">Your Cart</h2>

            {cartItems.length === 0 ? (
              <p className="text-gray-700">Your cart is currently empty.</p>
            ) : (
              <ul className="space-y-3">
                {cartItems.map((it) => (
                  <li key={it.id} className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-black">{it.name}</div>
                     <input
                        type="number"
                        min={1}
                        value={it.quantity}
                        onChange={(e) => updateCartItemQuantity(it.id, Number(e.target.value))}
                        className="w-16 text-center border rounded text-black"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="font-medium text-yellow-400">
                        ${it.price}
                      </div>
                      <button
                        className="text-sm text-red-500 cursor-pointer hover:text-red-700 font-bold"
                       onClick={() => {
                        if (window.confirm('Are you sure you want to remove this item from the cart?')) {
                          removeFromCart(it.id);
                        }
                      }}
                      >
                        X
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4 flex justify-end gap-2">
              <button
                ref={closeBtnRef}
                className="button bg-gray-200"
                onClick={onClose}
              >
                Close
              </button>
              <button
                className={`py-2 px-4 rounded-lg font-semibold ${
                  cartItems.length === 0
                    ? 'bg-gray-300 cursor-not-allowed text-black'
                    : 'bg-yellow-400 text-black hover:bg-yellow-600'
                }`}
                onClick={proceedToCheckout}
              >
                Checkout
              </button>
            </div>
            <p className="text-sm text-gray-600 font-mono">
              Total: ${cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2)}
            </p>

            {message && <p className="text-red-500 mt-2">{message}</p>}
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
