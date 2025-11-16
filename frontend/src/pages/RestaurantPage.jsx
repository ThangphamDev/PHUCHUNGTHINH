import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  Award,
  ChefHat,
  Heart,
  Clock,
  Users,
  ArrowRight,
  Star
} from 'lucide-react';
import Footer from '../components/layout/Footer';

gsap.registerPlugin(ScrollTrigger);

const RestaurantPage = () => {
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      // Hero animation
      gsap.from('.hero-content', {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      // Scroll-triggered animations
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

  const specialties = [
    {
      name: 'Cơm Lam Núi Rừng',
      description: 'Cơm nếp thơm ngon nướng trong ống tre, đậm đà hương vị truyền thống núi rừng Tây Bắc',
      price: '150.000đ',
      image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80',
      rating: 4.9,
    },
    {
      name: 'Gà Đồi Sốt Me',
      description: 'Gà đồi săn chắc, thịt ngọt tự nhiên, sốt me chua ngọt đặc biệt của nhà hàng',
      price: '280.000đ',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=600&q=80',
      rating: 5.0,
    },
    {
      name: 'Cá Lóc Nướng Trui',
      description: 'Cá lóc tươi sống, nướng trui giữ nguyên hương vị tự nhiên, ăn kèm rau rừng',
      price: '320.000đ',
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80',
      rating: 4.8,
    },
    {
      name: 'Lẩu Gà Lá É',
      description: 'Gà ta nguyên con, nước lẩu thanh ngọt từ lá é, măng rừng và các loại rau đặc sản',
      price: '450.000đ',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
      rating: 5.0,
    },
  ];

  const features = [
    {
      icon: <ChefHat size={32} />,
      title: 'Đầu Bếp Chuyên Nghiệp',
      description: 'Đội ngũ đầu bếp giàu kinh nghiệm, tay nghề cao, đam mê ẩm thực',
    },
    {
      icon: <Heart size={32} />,
      title: 'Nguyên Liệu Tươi Ngon',
      description: 'Nguyên liệu được chọn lọc kỹ lưỡng, đảm bảo an toàn vệ sinh thực phẩm',
    },
    {
      icon: <Award size={32} />,
      title: 'Công Thức Độc Quyền',
      description: 'Các món ăn được chế biến theo công thức gia truyền, hương vị đặc trưng',
    },
    {
      icon: <Users size={32} />,
      title: 'Phục Vụ Tận Tâm',
      description: 'Nhân viên nhiệt tình, chu đáo, luôn mang đến trải nghiệm tốt nhất',
    },
  ];

  return (
    <div ref={pageRef} className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
            alt="Ẩm thực quê hương"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>

        {/* Content */}
        <div className="hero-content relative z-10 container mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-accent-100/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <UtensilsCrossed size={20} />
            <span className="font-semibold">Ẩm Thực Quê Hương</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
            Hương Vị <span className="text-accent-50">Truyền Thống</span>
          </h1>

          <p className="font-elegant text-2xl md:text-3xl mb-4 max-w-3xl mx-auto">
            Trải nghiệm ẩm thực đậm đà bản sắc Việt
          </p>

          <p className="font-body text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Từ những món ăn dân dã đến các đặc sản cao cấp, tất cả được chế biến
            từ công thức gia truyền với tình yêu và tâm huyết
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu?category=restaurant"
              className="bg-accent-100 hover:bg-accent-200 text-white font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2"
            >
              Xem Thực Đơn
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/checkout?type=reservation"
              className="bg-white hover:bg-neutral-100 text-primary-400 font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Đặt Bàn Ngay
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* About Restaurant Cuisine */}
      <section className="fade-in-section py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <p className="font-body text-accent-100 font-semibold uppercase tracking-wider text-sm mb-2">
                  Về Ẩm Thực
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
                  Món Ăn Từ <span className="text-accent-50">Trái Tim</span>
                </h2>
              </div>

              <div className="space-y-4 font-body text-lg text-neutral-600 leading-relaxed">
                <p>
                  <strong className="text-primary-400">Ẩm thực quê hương</strong> tại Phúc Hưng Thịnh
                  không chỉ là những món ăn ngon, mà còn là câu chuyện về văn hóa, truyền thống
                  và tình yêu với ẩm thực Việt Nam.
                </p>

                <p>
                  Mỗi món ăn đều được chế biến từ <strong>công thức gia truyền</strong>, kết hợp
                  tinh hoa ẩm thực các vùng miền với sự sáng tạo hiện đại, mang đến hương vị
                  độc đáo khó quên.
                </p>

                <p>
                  Chúng tôi tự hào sử dụng <strong className="text-accent-100">100% nguyên liệu tươi sống</strong>,
                  được tuyển chọn kỹ lưỡng từ các vùng nguyên liệu uy tín, đảm bảo an toàn
                  vệ sinh thực phẩm tuyệt đối.
                </p>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="text-center">
                  <div className="font-display text-4xl font-bold text-accent-100">100+</div>
                  <div className="font-body text-sm text-neutral-600">Món Ăn</div>
                </div>
                <div className="w-px h-12 bg-neutral-200"></div>
                <div className="text-center">
                  <div className="font-display text-4xl font-bold text-accent-100">10+</div>
                  <div className="font-body text-sm text-neutral-600">Năm Kinh Nghiệm</div>
                </div>
                <div className="w-px h-12 bg-neutral-200"></div>
                <div className="text-center">
                  <div className="font-display text-4xl font-bold text-accent-100">50K+</div>
                  <div className="font-body text-sm text-neutral-600">Khách Hài Lòng</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80"
                alt="Món ăn 1"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80"
                alt="Món ăn 2"
                className="w-full h-64 object-cover rounded-2xl shadow-lg mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80"
                alt="Món ăn 3"
                className="w-full h-64 object-cover rounded-2xl shadow-lg -mt-8"
              />
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80"
                alt="Món ăn 4"
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="fade-in-section py-20 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-body text-accent-100 font-semibold uppercase tracking-wider text-sm mb-2">
              Món Đặc Sản
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
              Những Món Phải Thử
            </h2>
            <p className="font-body text-lg text-neutral-600 max-w-2xl mx-auto">
              Khám phá những món ăn đặc sắc, được yêu thích nhất tại nhà hàng
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialties.map((dish, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="text-yellow-400 fill-yellow-400" size={14} />
                    <span className="font-bold text-sm">{dish.rating}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-primary-400 mb-2">
                    {dish.name}
                  </h3>
                  <p className="font-body text-sm text-neutral-600 mb-4 line-clamp-2">
                    {dish.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-bold text-accent-100">
                      {dish.price}
                    </span>
                    <button className="bg-accent-100 hover:bg-accent-200 text-white p-2 rounded-lg transition-colors">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu?category=restaurant"
              className="bg-primary-400 hover:bg-primary-500 text-white font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 inline-flex items-center gap-2"
            >
              Xem Thực Đơn Đầy Đủ
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="fade-in-section py-20 bg-gradient-to-br from-accent-50/10 to-primary-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
              Cam Kết Chất Lượng
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-100 to-accent-200 text-white rounded-2xl mb-4">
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

      {/* CTA Section */}
      <section className="fade-in-section py-20 bg-gradient-to-r from-accent-100 to-accent-200 text-white">
        <div className="container mx-auto px-4 text-center">
          <Clock className="mx-auto mb-6" size={64} />
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Sẵn Sàng Đón Tiếp Bạn
          </h2>
          <p className="font-body text-xl mb-4 opacity-90">
            Giờ mở cửa: 7:00 - 22:00 (Tất cả các ngày)
          </p>
          <p className="font-body text-lg mb-8 opacity-80 max-w-2xl mx-auto">
            Hãy đến và thưởng thức những món ăn tuyệt vời trong không gian ấm cúng,
            phục vụ chu đáo cùng gia đình và bạn bè
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+84123456789"
              className="bg-white text-accent-100 hover:bg-neutral-100 font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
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

export default RestaurantPage;
