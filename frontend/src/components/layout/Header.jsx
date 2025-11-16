import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Phone, MapPin } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { getCartCount, setIsCartOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang Chủ', path: '/' },
    { name: 'Ẩm Thực', path: '/restaurant' },
    { name: 'Cà Phê', path: '/coffee' },
    { name: 'Trà', path: '/tea' },
    { name: 'Gọi Món', path: '/menu' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary-400 text-primary-50 py-2 hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-6">
              <a href="tel:+84123456789" className="flex items-center gap-2 hover:text-accent-50 transition-colors">
                <Phone size={16} />
                <span>0123 456 789</span>
              </a>
              <a href="#" className="flex items-center gap-2 hover:text-accent-50 transition-colors">
                <MapPin size={16} />
                <span>123 Đường ABC, Quận XYZ, TP.HCM</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span>Giờ mở cửa: 7:00 - 22:00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-lg py-2'
            : 'bg-white/95 backdrop-blur-sm py-4'
        }`}
      >
        <nav className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="text-2xl md:text-3xl font-display font-bold">
                <span className="text-primary-400">PHÚC</span>
                <span className="text-accent-50"> HƯNG</span>
                <span className="text-primary-300"> THỊNH</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-body font-medium transition-colors relative group ${
                    isActive(link.path)
                      ? 'text-accent-50'
                      : 'text-neutral-700 hover:text-accent-50'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-50 transition-all group-hover:w-full ${
                      isActive(link.path) ? 'w-full' : ''
                    }`}
                  />
                </Link>
              ))}
              {/* Book Table Button - Desktop */}
              <Link
                to="/checkout?type=reservation"
                className="bg-accent-100 hover:bg-accent-200 text-white font-body font-semibold px-6 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all transform hover:scale-105"
              >
                Đặt Bàn Ngay
              </Link>
            </div>

            {/* Cart & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-neutral-700 hover:text-accent-50 transition-colors"
                aria-label="Giỏ hàng"
              >
                <ShoppingCart size={24} />
                {getCartCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent-100 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {getCartCount()}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-neutral-700 hover:text-accent-50 transition-colors"
                aria-label="Menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-300 ${
              isMenuOpen ? 'max-h-[600px] mt-4' : 'max-h-0'
            }`}
          >
            <div className="flex flex-col space-y-4 pb-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`font-body font-medium py-2 px-4 rounded-lg transition-colors ${
                    isActive(link.path)
                      ? 'bg-accent-50 text-white'
                      : 'text-neutral-700 hover:bg-primary-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              {/* Book Table Button - Mobile */}
              <Link
                to="/checkout?type=reservation"
                onClick={() => setIsMenuOpen(false)}
                className="bg-accent-100 hover:bg-accent-200 text-white font-body font-semibold py-3 px-4 rounded-lg text-center shadow-md"
              >
                Đặt Bàn Ngay
              </Link>
              <div className="md:hidden flex flex-col space-y-2 text-sm text-neutral-600 pt-4 border-t border-neutral-200">
                <a href="tel:+84123456789" className="flex items-center gap-2">
                  <Phone size={16} />
                  <span>0123 456 789</span>
                </a>
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>123 Đường ABC, Quận XYZ, TP.HCM</span>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
