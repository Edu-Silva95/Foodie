import { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export default function Featured() {
  const [meal, setMeal] = useState(null);
  const [all, setAll] = useState(null);
  const [idx, setIdx] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/meals`)
      .then((r) => r.json())
      .then((data) => {
        setAll(data);
        const start = Math.floor(Math.random() * data.length);
        setIdx(start);
        setMeal(data[start]);
      })
      .catch(() => {});
  }, []);

  const next = () => {
    if (!all || idx === null) return;
    setIdx((i) => {
      const ni = (i + 1) % all.length;
      setMeal(all[ni]);
      return ni;
    });
  };

  const prev = () => {
    if (!all || idx === null) return;
    setIdx((i) => {
      const ni = (i - 1 + all.length) % all.length;
      setMeal(all[ni]);
      return ni;
    });
  };

  if (!meal) return <p className="text-gray-300">Loading...</p>;

  return (
    <div className="flex flex-col items-center mt-10 mb-10">
      <h1 className="text-xl text-yellow-400">Featured Dishes of the Day:</h1>
      <div className="w-11/12 max-w-2xl bg-[#1d1a16] rounded-lg overflow-hidden shadow-md mt-10">
        <div className="relative w-full h-56">
          <img
            src={`${API_BASE}/${meal.image}`}
            alt={meal.name}
            className="w-full h-full object-cover"
          />
          <button
            aria-label="Previous"
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 p-3 rounded-full"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            aria-label="Next"
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 p-3 rounded-full"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="p-4 text-center">
          <h3 className="text-lg font-bold text-yellow-400">{meal.name}</h3>
          <p className="text-sm text-gray-200 mt-2">{meal.description}</p>
          <p className="text-yellow-400 font-semibold mt-3">${meal.price}</p>
        </div>
      </div>
    </div>
  );
}
