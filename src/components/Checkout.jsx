import { useState } from 'react';
import { useCart } from './AddToCart';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export default function Checkout() {
  const { cartItems, clearCart } = useCart();
  const [customer, setCustomer] = useState({ name: '', email: '', street: '', 'postal-code': '', city: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const total = cartItems.reduce((s, it) => s + Number(it.price) * it.quantity, 0).toFixed(2);

  function handleChange(e) {
    const { name, value } = e.target;
    setCustomer((c) => ({ ...c, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!cartItems || cartItems.length === 0) {
      setError('Your cart is empty. Add some items before checking out.');
      return;
    }

    if (!customer.name.trim() || !customer.email.includes('@') || !customer.street.trim() || !customer['postal-code'].trim() || !customer.city.trim()) {
      setError('Please fill name, valid email, street, postal code and city.');
      return;
    }

    const orderData = {
      items: cartItems.map((it) => ({ id: it.id, name: it.name, price: it.price, quantity: it.quantity })),
      customer,
    };

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: orderData }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || `Server returned ${res.status}`);
      }

      setSuccess('Order placed! Thank you — your order was recorded.');
      clearCart();
      setCustomer({ name: '', email: '', street: '', 'postal-code': '', city: '' });
    } catch (err) {
      setError(err.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-[#1d1a16] rounded-md shadow-md text-white">
      <h2 className="text-2xl font-bold mb-4 text-yellow-400">Checkout</h2>

      {error && <div className="mb-4 text-red-400">{error}</div>}
      {success && <div className="mb-4 text-green-400">{success}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Name</label>
          <input name="name" value={customer.name} onChange={handleChange}   className="w-full p-2 rounded bg-[#2a261f] border border-gray-500 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400 text-yellow-400 " />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Email</label>
          <input name="email" value={customer.email} onChange={handleChange} className="w-full p-2 rounded bg-[#2a261f] border border-gray-500 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400 text-yellow-400 " />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Street</label>
          <input name="street" value={customer.street} onChange={handleChange} className="w-full p-2 rounded bg-[#2a261f] border border-gray-500 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400 text-yellow-400 " />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block mb-1 font-semibold">Postal code</label>
            <input name="postal-code" value={customer['postal-code']} onChange={handleChange} className="w-full p-2 rounded bg-[#2a261f] border border-gray-500 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400 text-yellow-400 " />
          </div>
          <div className="flex-1">
            <label className="block mb-1 font-semibold">City</label>
            <input name="city" value={customer.city} onChange={handleChange} className="w-full p-2 rounded bg-[#2a261f] border border-gray-500 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400 text-yellow-400" />
          </div>
        </div>

        <div className="pt-4 border-t border-gray-700">
          <h3 className="font-semibold mb-2">Order summary</h3>
          {cartItems.length === 0 ? (
            <p className="text-gray-300">Your cart is empty.</p>
          ) : (
            <ul className="space-y-2 mb-2">
              {cartItems.map((it) => (
                <li key={it.id} className="flex justify-between">
                  <span>{it.name} x{it.quantity}</span>
                  <span>${(Number(it.price) * it.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="flex justify-between font-bold mt-2"> <span>Total</span> <span>${total}</span> </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" disabled={loading} className="bg-yellow-400 text-black font-semibold py-2 px-4 rounded-lg hover:bg-yellow-300 transition mt-2">
            {loading ? 'Placing order...' : 'Place order'}
          </button>
        </div>
      </form>
    </div>
  );
}
