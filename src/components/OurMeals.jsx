import useMeals from '../hooks/useMeals';
import AddToCartButton from './AddToCart';

export default function OurMeals() {
  const { meals, loading, error } = useMeals();

  if (loading) return <p className="text-gray-300">Loading meals...</p>;
  if (error) return <p className="text-red-400">{error}</p>;

  return (
    <div className="w-full flex justify-center mt-6">
      <div className="w-11/12 max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {meals.map((meal) => (
          <div key={meal.id} className="bg-[#1d1a16] rounded-lg overflow-hidden shadow-md flex flex-col h-full">
            <img src={`${import.meta.env.VITE_API_BASE || 'http://localhost:3000'}/${meal.image}`} alt={meal.name} className="w-full h-48 object-cover" />
            <div className="p-4 text-center flex flex-col items-center flex-1 justify-between">
              <div>
                <h3 className="text-lg font-bold text-yellow-400">{meal.name}</h3>
                <p className="text-sm text-gray-200 mt-2">{meal.description}</p>
              </div>

              <div className="w-full mt-4 flex flex-col items-center">
                <p className="text-yellow-400 font-semibold">
                  <span className="inline-flex items-baseline gap-2">
                    <span className="font-mono tabular-nums w-16 text-right">${Number(meal.price).toFixed(2)}</span>
                  </span>
                </p>
                <AddToCartButton meal={meal} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
