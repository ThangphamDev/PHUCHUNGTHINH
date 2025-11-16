import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const EnhancedServiceCards = () => {
  const sectionRef = useRef(null);

  const services = [
    {
      id: 'restaurant',
      title: 'Ẩm Thực Quê Hương',
      subtitle: 'Hương vị đậm đà bản sắc Việt',
      description: 'Thưởng thức những món ăn truyền thống được chế biến từ công thức gia truyền, mang đậm hương vị quê hương. Nguyên liệu tươi ngon, an toàn được chọn lọc kỹ lưỡng mỗi ngày.',
      images: [
        'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80',
        'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80',
        'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80',
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
      ],
      featuredDishes: [
        {
          name: 'Cơm Lam Núi Rừng',
          description: 'Cơm nếp thơm ngon nướng trong ống tre, đậm đà hương vị truyền thống',
          price: '150.000đ',
          image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80',
        },
        {
          name: 'Gà Đồi Sốt Me',
          description: 'Gà đồi săn chắc, sốt me chua ngọt đặc biệt của nhà hàng',
          price: '280.000đ',
          image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&q=80',
        },
      ],
      background: 'linear-gradient(135deg, #FFE5D0 0%, #FFCBA4 100%)',
      link: '/restaurant',
    },
    {
      id: 'coffee',
      title: 'Không Gian Cafe',
      subtitle: 'Cafe nguyên chất - Không gian hiện đại',
      description: 'Thưởng thức những ly cafe được pha chế từ hạt cà phê nguyên chất, rang xay thủ công. Không gian ấm cúng, hiện đại là nơi lý tưởng để làm việc, gặp gỡ bạn bè.',
      images: [
        'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80',
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
        'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80',
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
        'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80',
      ],
      featuredDishes: [
        {
          name: 'Cà Phê Phin Truyền Thống',
          description: 'Cafe rang xay thủ công, pha phin đậm đà theo phong cách Việt Nam',
          price: '35.000đ',
          image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&q=80',
        },
        {
          name: 'Cappuccino Ý',
          description: 'Espresso thơm ngon kết hợp sữa tươi mịn màng, lớp foam hoàn hảo',
          price: '55.000đ',
          image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80',
        },
      ],
      background: 'linear-gradient(135deg, #D7CCC8 0%, #A1887F 100%)',
      link: '/coffee',
    },
    {
      id: 'tea',
      title: 'Không Gian Trà',
      subtitle: 'Trà xanh nguyên chất từ thiên nhiên',
      description: 'Đắm chìm trong hương vị trà truyền thống với các loại trà cao cấp từ vùng nguyên liệu nổi tiếng. Sản phẩm trà xanh đóng gói của chúng tôi luôn đảm bảo chất lượng cao nhất.',
      images: [
        'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80',
        'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80',
        'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&q=80',
        'https://images.unsplash.com/photo-1572372850684-9c7076d781d5?w=800&q=80',
        'https://images.unsplash.com/photo-1563822249366-7efbcdab37c8?w=800&q=80',
      ],
      featuredDishes: [
        {
          name: 'Trà Shan Tuyết Cổ Thụ',
          description: 'Trà quý từ cây chè cổ thụ hàng trăm năm tuổi, hương vị thanh khiết',
          price: '120.000đ',
          image: 'https://images.unsplash.com/photo-1597318281511-4b86e6d3e8e9?w=400&q=80',
        },
        {
          name: 'Trà Xanh Đóng Gói',
          description: 'Trà xanh nguyên chất, đóng gói tiện lợi, thích hợp làm quà tặng',
          price: '250.000đ/hộp',
          image: 'https://images.unsplash.com/photo-1563822249366-7efbcdab37c8?w=400&q=80',
        },
      ],
      background: 'linear-gradient(135deg, #C8E6C9 0%, #81C784 100%)',
      link: '/tea',
    },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-neutral-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-body text-accent-100 font-semibold uppercase tracking-wider text-sm mb-2">
            Dịch Vụ Của Chúng Tôi
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
            Ba Không Gian - Một Trải Nghiệm
          </h2>
          <p className="font-body text-lg text-neutral-600 max-w-2xl mx-auto">
            Khám phá thế giới ẩm thực đa dạng tại Phúc Hưng Thịnh
          </p>
        </div>

        {/* Service Cards */}
        <div className="space-y-20">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ service, index }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const cardRef = useRef(null);
  const isReverse = index % 2 === 1;

  // Auto-rotate images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % service.images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [service.images.length]);

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current.querySelector('.service-image-section'), {
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        x: isReverse ? 100 : -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from(cardRef.current.querySelector('.service-content-section'), {
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        x: isReverse ? -100 : 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
    }, cardRef);

    return () => ctx.revert();
  }, [isReverse]);

  return (
    <div
      ref={cardRef}
      className={`flex flex-col ${
        isReverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
      } gap-8 lg:gap-12 items-center`}
      style={{ background: service.background }}
      className="rounded-3xl p-8 lg:p-12 shadow-xl"
    >
      {/* Image Section with Carousel */}
      <div className="service-image-section w-full lg:w-1/2 space-y-4">
        {/* Main Image */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
          <img
            src={service.images[currentImageIndex]}
            alt={service.title}
            className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Image Counter */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
            {currentImageIndex + 1} / {service.images.length}
          </div>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-2 justify-center">
          {service.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImageIndex(idx)}
              className={`relative w-16 h-16 rounded-lg overflow-hidden transition-all ${
                idx === currentImageIndex
                  ? 'ring-4 ring-accent-100 scale-110'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className="service-content-section w-full lg:w-1/2 space-y-6">
        <div>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-primary-400 mb-2">
            {service.title}
          </h3>
          <p className="font-elegant text-xl text-primary-300 italic">
            {service.subtitle}
          </p>
        </div>

        <p className="font-body text-lg text-neutral-700 leading-relaxed">
          {service.description}
        </p>

        {/* Featured Dishes */}
        <div className="space-y-4">
          <h4 className="font-display text-xl font-bold text-primary-400 flex items-center gap-2">
            <Star className="text-accent-100 fill-accent-100" size={20} />
            Món Nổi Bật
          </h4>

          <div className="grid md:grid-cols-2 gap-4">
            {service.featuredDishes.map((dish, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h5 className="font-display text-lg font-bold text-primary-400 mb-1">
                    {dish.name}
                  </h5>
                  <p className="font-body text-sm text-neutral-600 mb-2">
                    {dish.description}
                  </p>
                  <p className="font-body text-lg font-bold text-accent-100">
                    {dish.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <Link
          to={service.link}
          className="inline-flex items-center gap-2 bg-primary-400 hover:bg-primary-500 text-white font-body font-semibold px-8 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg"
        >
          Khám Phá Thêm
          <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
};

export default EnhancedServiceCards;
