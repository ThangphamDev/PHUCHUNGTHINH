import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { Coffee, Heart, Wifi, BookOpen, ArrowRight, Star, Award } from 'lucide-react';
import Footer from '../components/layout/Footer';

gsap.registerPlugin(ScrollTrigger);

const CoffeePage = () => {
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

  const coffeeMenu = [
    {
      name: 'Cà Phê Phin Truyền Thống',
      description: 'Cafe rang xay thủ công, pha phin đậm đà theo phong cách Việt Nam',
      price: '35.000đ',
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80',
      rating: 4.9,
      bestseller: true,
    },
    {
      name: 'Cappuccino Ý',
      description: 'Espresso thơm ngon kết hợp sữa tươi mịn màng, lớp foam hoàn hảo',
      price: '55.000đ',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80',
      rating: 5.0,
    },
    {
      name: 'Latte Nghệ Thuật',
      description: 'Espresso mềm mại với sữa tươi, trang trí latte art tinh tế',
      price: '50.000đ',
      image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=600&q=80',
      rating: 4.8,
    },
    {
      name: 'Cold Brew',
      description: 'Cafe ủ lạnh 12 tiếng, vị ngọt tự nhiên, thanh mát',
      price: '45.000đ',
      image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600&q=80',
      rating: 4.9,
      bestseller: true,
    },
  ];

  const features = [
    {
      icon: <Coffee size={32} />,
      title: 'Hạt Cafe Nguyên Chất',
      description: 'Cafe rang xay thủ công từ hạt Arabica & Robusta chất lượng cao',
    },
    {
      icon: <Wifi size={32} />,
      title: 'WiFi Tốc Độ Cao',
      description: 'Kết nối internet miễn phí, lý tưởng cho làm việc và học tập',
    },
    {
      icon: <BookOpen size={32} />,
      title: 'Không Gian Yên Tĩnh',
      description: 'Thiết kế hiện đại, thoải mái, phù hợp để đọc sách và thư giãn',
    },
    {
      icon: <Heart size={32} />,
      title: 'Barista Chuyên Nghiệp',
      description: 'Đội ngũ pha chế tài năng, nhiệt tình, tư vấn tận tâm',
    },
  ];

  return (
    <div ref={pageRef} className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1920&q=80"
            alt="Không gian cafe"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>

        <div className="hero-content relative z-10 container mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-amber-900/30 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Coffee size={20} />
            <span className="font-semibold">Không Gian Cafe</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
            Cafe <span className="text-amber-400">Nguyên Chất</span>
          </h1>

          <p className="font-elegant text-2xl md:text-3xl mb-4 max-w-3xl mx-auto">
            Hương vị đậm đà từ mỗi hạt cafe
          </p>

          <p className="font-body text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Thưởng thức ly cafe được pha chế từ hạt cà phê nguyên chất, rang xay thủ công
            trong không gian ấm cúng, hiện đại
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu?category=coffee"
              className="bg-amber-600 hover:bg-amber-700 text-white font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2"
            >
              Xem Menu Coffee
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
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80"
                  alt="Cafe 1"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80"
                  alt="Cafe 2"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg mt-8"
                />
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80"
                  alt="Cafe 3"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg -mt-8"
                />
                <img
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&q=80"
                  alt="Cafe 4"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>

            <div className="space-y-6 order-1 lg:order-2">
              <div>
                <p className="font-body text-amber-700 font-semibold uppercase tracking-wider text-sm mb-2">
                  Về Không Gian Cafe
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
                  Nơi <span className="text-amber-600">Thư Giãn</span> Hoàn Hảo
                </h2>
              </div>

              <div className="space-y-4 font-body text-lg text-neutral-600 leading-relaxed">
                <p>
                  <strong className="text-primary-400">Không gian cafe</strong> tại Phúc Hưng Thịnh
                  được thiết kế hiện đại, ấm cúng với ánh sáng tự nhiên, tạo cảm giác thoải mái
                  và gần gũi.
                </p>

                <p>
                  Chúng tôi sử dụng <strong className="text-amber-700">hạt cafe nguyên chất 100%</strong>,
                  được rang xay thủ công mỗi ngày, đảm bảo hương vị thơm ngon, đậm đà nhất.
                </p>

                <p>
                  Đội ngũ barista chuyên nghiệp, được đào tạo bài bản, luôn sẵn sàng pha chế
                  những ly cafe hoàn hảo và tư vấn cho bạn lựa chọn phù hợp nhất.
                </p>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="text-center">
                  <div className="font-display text-4xl font-bold text-amber-700">30+</div>
                  <div className="font-body text-sm text-neutral-600">Loại Cafe</div>
                </div>
                <div className="w-px h-12 bg-neutral-200"></div>
                <div className="text-center">
                  <div className="font-display text-4xl font-bold text-amber-700">WiFi</div>
                  <div className="font-body text-sm text-neutral-600">Miễn Phí</div>
                </div>
                <div className="w-px h-12 bg-neutral-200"></div>
                <div className="text-center">
                  <div className="font-display text-4xl font-bold text-amber-700">7-22h</div>
                  <div className="font-body text-sm text-neutral-600">Mở Cửa</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section className="fade-in-section py-20 bg-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-body text-amber-700 font-semibold uppercase tracking-wider text-sm mb-2">
              Menu Nổi Bật
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
              Cafe Được Yêu Thích Nhất
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coffeeMenu.map((item, index) => (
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
                    <div className="absolute top-4 left-4 bg-amber-600 text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-semibold">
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
                    <span className="font-display text-2xl font-bold text-amber-700">
                      {item.price}
                    </span>
                    <button className="bg-amber-600 hover:bg-amber-700 text-white p-2 rounded-lg transition-colors">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu?category=coffee"
              className="bg-amber-700 hover:bg-amber-800 text-white font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center gap-2"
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
                className="text-center bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-600 to-amber-800 text-white rounded-2xl mb-4">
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
      <section className="fade-in-section py-20 bg-gradient-to-r from-amber-700 to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <Coffee className="mx-auto mb-6" size={64} />
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Ghé Thăm Quán Cafe Ngay Hôm Nay
          </h2>
          <p className="font-body text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Hãy đến và thưởng thức ly cafe thơm ngon trong không gian ấm cúng, hiện đại
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+84123456789"
              className="bg-white text-amber-700 hover:bg-neutral-100 font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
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

export default CoffeePage;
