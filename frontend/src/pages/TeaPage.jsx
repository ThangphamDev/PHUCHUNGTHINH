import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { Leaf, Heart, Sparkles, Package, ArrowRight, Star, Award } from 'lucide-react';
import Footer from '../components/layout/Footer';

gsap.registerPlugin(ScrollTrigger);

const TeaPage = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.from('.hero-content', {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.fade-in-section').forEach((section) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const teaMenu = [
    {
      name: 'Trà Shan Tuyết Cổ Thụ',
      description: 'Trà quý từ cây chè cổ thụ hàng trăm năm tuổi, hương vị thanh khiết độc đáo',
      price: '120.000đ',
      image: 'https://images.unsplash.com/photo-1597318281511-4b86e6d3e8e9?w=600&q=80',
      rating: 5.0,
      bestseller: true,
    },
    {
      name: 'Trà Xanh Đóng Gói',
      description: 'Trà xanh nguyên chất, đóng gói tiện lợi, thích hợp làm quà tặng',
      price: '250.000đ/hộp',
      image: 'https://images.unsplash.com/photo-1563822249366-7efbcdab37c8?w=600&q=80',
      rating: 4.9,
      bestseller: true,
    },
    {
      name: 'Trà Sen Tây Hồ',
      description: 'Trà xanh ướp hương sen tươi theo phương pháp truyền thống Hà Nội',
      price: '80.000đ',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80',
      rating: 4.8,
    },
    {
      name: 'Trà Ô Long Kim Tuyên',
      description: 'Trà ô long cao cấp, hương thơm quyến rũ, vị ngọt thanh tự nhiên',
      price: '95.000đ',
      image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80',
      rating: 4.9,
    },
  ];

  const features = [
    {
      icon: <Leaf size={32} />,
      title: 'Trà Nguyên Chất 100%',
      description: 'Từ vùng nguyên liệu trà nổi tiếng, không pha trộn tạp chất',
    },
    {
      icon: <Sparkles size={32} />,
      title: 'Không Gian Thiền Tịnh',
      description: 'Thiết kế yên tĩnh, giúp thư giãn và tái tạo năng lượng',
    },
    {
      icon: <Package size={32} />,
      title: 'Trà Đóng Gói Cao Cấp',
      description: 'Sản phẩm trà đóng gói sang trọng, quà tặng ý nghĩa',
    },
    {
      icon: <Heart size={32} />,
      title: 'Pha Chế Chuyên Nghiệp',
      description: 'Nghệ thuật pha trà truyền thống kết hợp hiện đại',
    },
  ];

  const benefits = [
    'Giàu chất chống oxy hóa',
    'Tốt cho sức khỏe tim mạch',
    'Giúp giảm căng thẳng',
    'Tăng cường miễn dịch',
    'Hỗ trợ tiêu hóa',
    'Làm đẹp da tự nhiên',
  ];

  return (
    <div ref={pageRef} className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=1920&q=80"
            alt="Không gian trà"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>

        <div className="hero-content relative z-10 container mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-green-900/30 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Leaf size={20} />
            <span className="font-semibold">Không Gian Trà</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
            Trà <span className="text-green-400">Nguyên Chất</span>
          </h1>

          <p className="font-elegant text-2xl md:text-3xl mb-4 max-w-3xl mx-auto">
            Hương vị thanh khiết từ thiên nhiên
          </p>

          <p className="font-body text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Đắm chìm trong hương vị trà truyền thống với các loại trà cao cấp được tuyển chọn
            kỹ lưỡng từ vùng nguyên liệu nổi tiếng
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu?category=tea"
              className="bg-green-600 hover:bg-green-700 text-white font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2"
            >
              Xem Menu Trà
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/checkout?type=reservation"
              className="bg-white hover:bg-neutral-100 text-primary-400 font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Đặt Bàn
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="fade-in-section py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <p className="font-body text-green-700 font-semibold uppercase tracking-wider text-sm mb-2">
                  Về Không Gian Trà
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
                  Thiên Đường <span className="text-green-600">Trà Việt</span>
                </h2>
              </div>

              <div className="space-y-4 font-body text-lg text-neutral-600 leading-relaxed">
                <p>
                  <strong className="text-primary-400">Không gian trà</strong> tại Phúc Hưng Thịnh
                  là nơi bạn tìm thấy sự bình yên, thư thái giữa cuộc sống hối hả.
                </p>

                <p>
                  Chúng tôi tự hào mang đến <strong className="text-green-700">trà xanh nguyên chất 100%</strong>
                  từ vùng đảo chè Thanh Chương nổi tiếng, được chế biến và bảo quản theo quy trình
                  nghiêm ngặt.
                </p>

                <p>
                  Đặc biệt, sản phẩm <strong className="text-green-700">trà xanh đóng gói</strong> của
                  chúng tôi là lựa chọn quà tặng ý nghĩa cho người thân, bạn bè và đối tác.
                </p>
              </div>

              {/* Benefits Grid */}
              <div className="grid grid-cols-2 gap-3 pt-4">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-green-50 px-4 py-3 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0"></div>
                    <span className="font-body text-sm text-neutral-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80"
                alt="Trà 1"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80"
                alt="Trà 2"
                className="w-full h-64 object-cover rounded-2xl shadow-lg mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1572372850684-9c7076d781d5?w=400&q=80"
                alt="Trà 3"
                className="w-full h-64 object-cover rounded-2xl shadow-lg -mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1563822249366-7efbcdab37c8?w=400&q=80"
                alt="Trà 4"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tea Menu */}
      <section className="fade-in-section py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-body text-green-700 font-semibold uppercase tracking-wider text-sm mb-2">
              Menu Trà Cao Cấp
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
              Trà Được Yêu Thích Nhất
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teaMenu.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {item.bestseller && (
                    <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-semibold">
                      <Award size={14} />
                      Best Seller
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="text-yellow-400 fill-yellow-400" size={14} />
                    <span className="font-bold text-sm">{item.rating}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-primary-400 mb-2">
                    {item.name}
                  </h3>
                  <p className="font-body text-sm text-neutral-600 mb-4 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-bold text-green-700">
                      {item.price}
                    </span>
                    <button className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg transition-colors">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu?category=tea"
              className="bg-green-700 hover:bg-green-800 text-white font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center gap-2"
            >
              Xem Menu Đầy Đủ
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="fade-in-section py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-600 to-green-800 text-white rounded-2xl mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-primary-400 mb-3">
                  {feature.title}
                </h3>
                <p className="font-body text-neutral-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="fade-in-section py-20 bg-gradient-to-r from-green-700 to-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <Leaf className="mx-auto mb-6" size={64} />
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Thưởng Thức Trà Nguyên Chất Hôm Nay
          </h2>
          <p className="font-body text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Ghé thăm không gian trà để trải nghiệm hương vị tinh tế và tìm lại sự bình yên
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+84123456789"
              className="bg-white text-green-700 hover:bg-neutral-100 font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Gọi Ngay: 0123 456 789
            </a>
            <Link
              to="/checkout?type=reservation"
              className="bg-primary-400 hover:bg-primary-500 text-white font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Đặt Bàn Online
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TeaPage;
