import { useState } from 'react';
import Home from './components/Home';
import About from './components/About';
import NavBar from './components/NavBar';
import Cart from './components/Cart';
import { CartProvider } from './components/AddToCart';

function App() {
  const [route, setRoute] = useState('home');

  return (
    <CartProvider>
      <NavBar onNavigate={(r) => setRoute(r)} />
      {(route === 'home' || route === 'cart') && <Home />}
      {route === 'about' && <About onBack={() => setRoute('home')} />}
      {route === 'cart' && <Cart isOpen={true} onClose={() => setRoute('home')} />}
    </CartProvider>
  );
}

export default App;
