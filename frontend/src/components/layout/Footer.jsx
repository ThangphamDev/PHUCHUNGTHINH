import { Facebook, Instagram, Youtube, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-400 text-primary-50">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold mb-4">
              <span className="text-primary-50">PHÚC</span>
              <span className="text-accent-50"> HƯNG</span>
              <span className="text-coffee-100"> THỊNH</span>
            </h3>
            <p className="font-body text-sm text-primary-100 mb-4">
              Hương vị tinh tế - Không gian sang trọng. Trải nghiệm ẩm thực đẳng cấp với thực đơn đa dạng.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-2 bg-primary-300 hover:bg-accent-50 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-primary-300 hover:bg-accent-50 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-primary-300 hover:bg-accent-50 rounded-full transition-colors"
                aria-label="Youtube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold mb-4">Liên Kết</h4>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <Link to="/" className="text-primary-100 hover:text-accent-50 transition-colors">
                  Trang Chủ
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-primary-100 hover:text-accent-50 transition-colors">
                  Thực Đơn
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-primary-100 hover:text-accent-50 transition-colors">
                  Về Chúng Tôi
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-100 hover:text-accent-50 transition-colors">
                  Liên Hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-bold mb-4">Dịch Vụ</h4>
            <ul className="space-y-2 font-body text-sm">
              <li>
                <Link to="/menu?category=restaurant" className="text-primary-100 hover:text-accent-50 transition-colors">
                  Nhà Hàng
                </Link>
              </li>
              <li>
                <Link to="/menu?category=coffee" className="text-primary-100 hover:text-accent-50 transition-colors">
                  Coffee
                </Link>
              </li>
              <li>
                <Link to="/menu?category=tea" className="text-primary-100 hover:text-accent-50 transition-colors">
                  Tea
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-primary-100 hover:text-accent-50 transition-colors">
                  Đặt Bàn
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-bold mb-4">Liên Hệ</h4>
            <ul className="space-y-3 font-body text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-primary-100">
                  123 Đường ABC, Quận XYZ, TP. Hồ Chí Minh
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="flex-shrink-0" />
                <a href="tel:+84123456789" className="text-primary-100 hover:text-accent-50 transition-colors">
                  0123 456 789
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="flex-shrink-0" />
                <a href="mailto:info@phuchungtinh.vn" className="text-primary-100 hover:text-accent-50 transition-colors">
                  info@phuchungtinh.vn
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={18} className="mt-1 flex-shrink-0" />
                <span className="text-primary-100">
                  Mở cửa: 7:00 - 22:00<br />Tất cả các ngày trong tuần
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-300">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-100">
            <p className="font-body">
              &copy; {currentYear} PHÚC HƯNG THỊNH. All rights reserved.
            </p>
            <div className="flex gap-6 font-body">
              <Link to="/privacy" className="hover:text-accent-50 transition-colors">
                Chính Sách Bảo Mật
              </Link>
              <Link to="/terms" className="hover:text-accent-50 transition-colors">
                Điều Khoản Sử Dụng
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
