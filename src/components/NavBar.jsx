export default function NavBar({ onNavigate = () => {} }) {
  return (
    <nav className="bg-[#2c2a26] p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="src/assets/logo.jpg" alt="Foodie Logo" className="w-12 h-12 rounded-full object-cover"/>
          <h1 className="text-2xl font-bold text-yellow-400">Foodie</h1>
        </div>
        <ul className="flex items-center space-x-6">
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="text-gray-300 hover:text-yellow-400"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="text-gray-300 hover:text-yellow-400"
            >
              About
            </a>
          </li>
          <li>
            <a href="#"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('cart');
              }}
              className="text-gray-300 hover:text-yellow-400"
            >
              Cart
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
