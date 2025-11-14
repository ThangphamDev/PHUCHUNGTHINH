import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/layout/Header';
import CartSidebar from './components/cart/CartSidebar';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  return (
    <Router>
      <CartProvider>
        <div className="min-h-screen bg-white">
          <Header />
          <CartSidebar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/booking" element={<CheckoutPage />} />
            <Route path="/about" element={<div className="min-h-screen flex items-center justify-center"><h1 className="font-display text-4xl font-bold text-primary-400">Về Chúng Tôi</h1></div>} />
            <Route path="/contact" element={<div className="min-h-screen flex items-center justify-center"><h1 className="font-display text-4xl font-bold text-primary-400">Liên Hệ</h1></div>} />
          </Routes>
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;
