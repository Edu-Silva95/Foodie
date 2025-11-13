export default function About({ onBack = () => {} }) {
  return (
    <div className="p-6 flex flex-col items-center">
      <h1 className="text-2xl font-bold">Hello and thank you for visiting Foodie!</h1>
      <p className="mb-5 mt-20">This is a Junior Developers project, aiming to practice React, using Node.js/Express for the backend and Vite for the frontend.</p>
      <p className="mb-20">Thank you for your interest! Have a great day!</p>
      <button onClick={onBack} className="bg-yellow-400 text-black font-semibold py-2 px-4 rounded-lg mt-2 cursor-pointer hover:bg-yellow-600 shadow-md transform transition-transform duration-100 ease-out active:translate-y-1 active:scale-95 active:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300">Back to Home</button>
    </div>
  );
}
