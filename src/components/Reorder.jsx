import { useEffect, useState } from 'react';
import { useCart } from './AddToCart';

export default function Reorder() {
  const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';
  const { addToCart } = useCart();

  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState({});
  const [showAll, setShowAll] = useState(false);

  const reorder = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    if (order?.items) {
      order.items.forEach(item => {
        addToCart({ id: item.id, name: item.name, price: Number(item.price) });
      });
      setMessages(prev => ({ ...prev, [orderId]: `${order.items.map(item => item.name).join(', ')} added to cart!` }));
      setTimeout(() => {
        setMessages(prev => ({ ...prev, [orderId]: '' }));
      }, 2000);
    }
  };

  useEffect(() => {
    fetch(`${API_BASE}/orders`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setOrders(data);
        } else if (data && Array.isArray(data.orders)) {
          setOrders(data.orders);
        } else {
          setOrders([]);
        }
      })
      .catch(() => setOrders([]));
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    if (showAll) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = prev || '';
    }
    return () => {
      document.body.style.overflow = prev || '';
    };
  }, [showAll]);

  const visibleOrders = orders.slice(0, 3);

  const renderOrderList = (ordersToRender) => (
    <ul className="mt-10">
      {ordersToRender.map((order) => {
        const displayDate = order.date
          ? new Date(order.date).toLocaleDateString()
          : 'Unknown';
        const total = typeof order.total !== 'undefined'
          ? order.total
          : (order.items || []).reduce(
              (s, it) => s + Number(it.price) * (it.quantity || 1),
              0
            ).toFixed(2);
        const mealName =
          order.mealName ??
          (Array.isArray(order.items) && order.items[0]
            ? order.items[0].name
            : 'Unknown Meal');

        return (
          <li
            key={order.id}
            className="mb-4 p-4 bg-[#1d1a16] rounded-lg shadow-md flex flex-col gap-3"
          >
            <h2 className="text-lg font-bold text-yellow-400">{mealName}</h2>
            <p className="text-sm text-gray-200">Ordered on: {displayDate}</p>
            <p className="text-yellow-400 font-semibold mt-2">Total: ${total}</p>
            <button
              className="flex self-center text-center bg-yellow-400 text-black font-semibold py-1 px-3 rounded-lg cursor-pointer"
              onClick={() => reorder(order.id)}
            >
              Reorder
            </button>
            {messages[order.id] && (
              <div className="relative mt-4 mb-2 left-1/2 -translate-x-1/2 bg-black text-yellow-400 text-sm px-3 py-1 rounded-md shadow-lg animate-fade">
                {messages[order.id]}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Your Previous Orders:</h1>

      {orders.length === 0 ? (
        <p className="text-gray-300">You have no previous orders.</p>
      ) : (
        <>
          {renderOrderList(visibleOrders)}

          {orders.length > 3 && (
            <div className="flex justify-center mt-4">
              <button
                onClick={() => setShowAll(true)}
                className="bg-yellow-400 text-black font-semibold mt-10 py-2 px-4 rounded-lg hover:bg-yellow-300 transition cursor-pointer"
              >
                Show All (
                <span className="relative -top-[2px] inline-block">{orders.length}</span>
                )
              </button>
            </div>
          )}
        </>
      )}

      {showAll && (
        <div
          onClick={() => setShowAll(false)}
          className="fixed inset-0 backdrop-blur-sm bg-opacity-70 flex justify-center items-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#2a261f] p-6 rounded-lg max-w-3xl w-full max-h-[80vh] overflow-y-auto custom-scrollbar"
          >
            <h2 className="text-2xl font-bold text-yellow-400 mb-4">
              All Previous Orders
            </h2>
            {renderOrderList(orders)}
            <div className="flex justify-end mt-4">
              <button
                onClick={() => setShowAll(false)}
                className="bg-yellow-400 text-black font-semibold py-2 px-4 rounded-lg hover:bg-yellow-300 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
