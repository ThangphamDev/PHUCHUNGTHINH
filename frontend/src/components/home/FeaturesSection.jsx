import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UtensilsCrossed, Coffee, Leaf, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const FeaturesSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const features = gsap.utils.toArray('.feature-item');

      features.forEach((feature, index) => {
        const isReverse = index % 2 === 1;

        gsap.from(feature.querySelector('.feature-image'), {
          scrollTrigger: {
            trigger: feature,
            start: 'top 80%',
            end: 'top 20%',
            toggleActions: 'play none none reverse',
          },
          x: isReverse ? 100 : -100,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        });

        gsap.from(feature.querySelector('.feature-content'), {
          scrollTrigger: {
            trigger: feature,
            start: 'top 80%',
            end: 'top 20%',
            toggleActions: 'play none none reverse',
          },
          x: isReverse ? -100 : 100,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      id: 1,
      icon: <UtensilsCrossed size={48} />,
      title: 'Nhà Hàng Cao Cấp',
      description:
        'Trải nghiệm ẩm thực đẳng cấp với những món ăn được chế biến từ nguyên liệu tươi ngon, công thức độc quyền và bàn tay tài hoa của đội ngũ đầu bếp chuyên nghiệp.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
      color: 'restaurant',
      link: '/menu?category=restaurant',
    },
    {
      id: 2,
      icon: <Coffee size={48} />,
      title: 'Không Gian Coffee',
      description:
        'Thưởng thức ly cafe được pha chế từ hạt cà phê nguyên chất, rang xay thủ công trong không gian ấm cúng, hiện đại. Nơi lý tưởng để làm việc, gặp gỡ bạn bè hay thư giãn.',
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80',
      color: 'coffee',
      link: '/menu?category=coffee',
    },
    {
      id: 3,
      icon: <Leaf size={48} />,
      title: 'Không Gian Tea',
      description:
        'Đắm chìm trong hương vị trà truyền thống với các loại trà cao cấp được tuyển chọn kỹ lưỡng. Không gian thiền tịnh giúp bạn tìm lại sự bình yên và thư thái.',
      image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80',
      color: 'primary',
      link: '/menu?category=tea',
    },
  ];

  return (
    <section id="features" ref={sectionRef} className="py-20 bg-neutral-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
            Khám Phá Không Gian
          </h2>
          <p className="font-body text-lg text-neutral-600 max-w-2xl mx-auto">
            Ba không gian độc đáo, một trải nghiệm hoàn hảo
          </p>
        </div>

        {/* Features */}
        <div className="space-y-24">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={`feature-item flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-8 lg:gap-12 items-center`}
            >
              {/* Image */}
              <div className="feature-image w-full lg:w-1/2">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-[400px] object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className={`absolute top-6 left-6 p-4 bg-${feature.color}-400 rounded-full text-${feature.color}-50`}>
                    {feature.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="feature-content w-full lg:w-1/2 space-y-6">
                <h3 className="font-display text-3xl md:text-4xl font-bold text-primary-400">
                  {feature.title}
                </h3>
                <p className="font-body text-lg text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
                <Link
                  to={feature.link}
                  className={`inline-flex items-center gap-2 bg-${feature.color}-400 hover:bg-${feature.color}-500 text-white font-body font-semibold px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-lg`}
                >
                  Khám Phá Ngay
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
