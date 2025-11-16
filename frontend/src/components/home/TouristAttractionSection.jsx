import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Camera, TreePine, Mountain, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TouristAttractionSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.attraction-content', {
        scrollTrigger: {
          trigger: '.attraction-content',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.attraction-images', {
        scrollTrigger: {
          trigger: '.attraction-images',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.feature-badge', {
        scrollTrigger: {
          trigger: '.feature-badges',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'back.out(1.7)',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: <TreePine size={28} />,
      title: 'Đồi Chè Xanh Mướt',
      description: 'Cánh đồng trà xanh bạt ngàn, không khí trong lành',
    },
    {
      icon: <Camera size={28} />,
      title: 'Điểm Sống Ảo',
      description: 'Vô vàn góc chụp đẹp, view thiên nhiên tuyệt vời',
    },
    {
      icon: <Mountain size={28} />,
      title: 'Cảnh Quan Thiên Nhiên',
      description: 'Hòa mình vào thiên nhiên, thư giãn tuyệt đối',
    },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="attraction-content space-y-6">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold text-sm">
              <MapPin size={18} />
              <span>Điểm Đến Du Lịch Nổi Tiếng</span>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400">
                Khu Du Lịch <br />
                <span className="text-green-600">Đảo Chè Thanh Chương</span>
              </h2>
              <p className="font-elegant text-2xl text-green-700 italic">
                Thiên đường xanh mát ngay bên cạnh
              </p>
            </div>

            <div className="space-y-4 font-body text-neutral-700 text-lg leading-relaxed">
              <p>
                Chỉ cách nhà hàng <strong className="text-green-600">Phúc Hưng Thịnh</strong> vài
                bước chân là Khu Du Lịch <strong>Đảo Chè Thanh Chương</strong> - một trong những
                điểm đến du lịch sinh thái nổi tiếng của vùng.
              </p>

              <p>
                Với hàng trăm hecta đồi chè xanh mướt trải dài bất tận, không khí trong lành,
                mát mẻ quanh năm, đây là nơi lý tưởng để du khách tham quan, chụp ảnh và
                trải nghiệm cuộc sống nông thôn yên bình.
              </p>

              <p>
                Sau khi khám phá vẻ đẹp của đảo chè, hãy ghé <strong className="text-accent-100">
                Phúc Hưng Thịnh</strong> để thưởng thức những món ăn ngon, ly cafe thơm,
                tách trà xanh thanh mát trong không gian nghỉ dưỡng thoải mái với bãi đỗ xe
                rộng rãi, tiện lợi.
              </p>
            </div>

            {/* Feature Badges */}
            <div className="feature-badges grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="feature-badge text-center p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="text-green-600 flex justify-center mb-2">
                    {feature.icon}
                  </div>
                  <h4 className="font-display font-bold text-primary-400 text-sm mb-1">
                    {feature.title}
                  </h4>
                  <p className="font-body text-xs text-neutral-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a
                href="https://www.facebook.com/profile.php?id=61569973273212"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                Tìm Hiểu Thêm
                <ExternalLink size={20} />
              </a>
            </div>
          </div>

          {/* Right Images */}
          <div className="attraction-images relative">
            {/* Main Large Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-4">
              <img
                src="https://images.unsplash.com/photo-1563789031959-4c02bcb41319?w=800&q=80"
                alt="Đảo chè Thanh Chương"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-display text-2xl font-bold text-white mb-1">
                  Đồi Chè Xanh Mướt
                </h3>
                <p className="font-body text-white/90">
                  Cảnh quan thiên nhiên tuyệt đẹp
                </p>
              </div>
            </div>

            {/* Small Images Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="relative rounded-xl overflow-hidden shadow-lg group">
                <img
                  src="https://images.unsplash.com/photo-1587897773780-fe72528d0e51?w=400&q=80"
                  alt="Đảo chè view 1"
                  className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="relative rounded-xl overflow-hidden shadow-lg group">
                <img
                  src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80"
                  alt="Đảo chè view 2"
                  className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="relative rounded-xl overflow-hidden shadow-lg group">
                <img
                  src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80"
                  alt="Đảo chè view 3"
                  className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-green-400/30 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-emerald-400/30 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TouristAttractionSection;
