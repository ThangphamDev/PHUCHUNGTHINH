import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Users, Heart, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate stats
      gsap.from('.stat-item', {
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });

      // Animate content
      gsap.from('.about-content', {
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.about-image', {
        scrollTrigger: {
          trigger: '.about-image',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: <Award size={32} />, value: '10+', label: 'Năm Kinh Nghiệm' },
    { icon: <Users size={32} />, value: '50K+', label: 'Khách Hàng Hài Lòng' },
    { icon: <Heart size={32} />, value: '100%', label: 'Nguyên Liệu Tươi Ngon' },
    { icon: <TrendingUp size={32} />, value: '4.9★', label: 'Đánh Giá Trung Bình' },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Stats Section */}
        <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item text-center p-6 rounded-xl bg-gradient-to-br from-primary-50 to-coffee-50 hover:shadow-lg transition-shadow"
            >
              <div className="text-accent-100 flex justify-center mb-3">
                {stat.icon}
              </div>
              <div className="font-display text-3xl font-bold text-primary-400 mb-1">
                {stat.value}
              </div>
              <div className="font-body text-sm text-neutral-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="about-content space-y-6">
            <div className="space-y-2">
              <p className="font-body text-accent-100 font-semibold uppercase tracking-wider text-sm">
                Về Chúng Tôi
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400">
                Chào Mừng Đến Với<br />
                <span className="text-accent-50">Phúc Hưng Thịnh</span>
              </h2>
            </div>

            <div className="space-y-4 font-body text-neutral-600 leading-relaxed text-lg">
              <p>
                <strong className="text-primary-400">Phúc Hưng Thịnh</strong> tự hào là điểm đến
                ẩm thực đa dạng, nơi hội tụ tinh hoa của ba không gian độc đáo:
                <span className="text-accent-100 font-semibold"> Nhà Hàng Cao Cấp</span>,
                <span className="text-accent-100 font-semibold"> Không Gian Cafe Hiện Đại</span>, và
                <span className="text-accent-100 font-semibold"> Phòng Trà Truyền Thống</span>.
              </p>

              <p>
                Tọa lạc ngay cạnh <strong>Khu Du Lịch Đảo Chè Thanh Chương</strong> nổi tiếng,
                nhà hàng không chỉ mang đến những món ăn đậm đà hương vị quê hương, mà còn
                là nơi lý tưởng để nghỉ chân, thư giãn với không gian rộng rãi, mát mẻ và
                bãi đỗ xe tiện lợi.
              </p>

              <p>
                Với đội ngũ đầu bếp tài hoa, chúng tôi cam kết mang đến trải nghiệm ẩm thực
                đẳng cấp với nguyên liệu tươi ngon, được chọn lọc kỹ lưỡng mỗi ngày. Đặc biệt,
                <strong className="text-primary-400"> Trà Xanh Đóng Gói</strong> của chúng tôi
                được sản xuất từ vùng nguyên liệu trà nổi tiếng, mang hương vị thuần khiết
                của thiên nhiên.
              </p>
            </div>

            <div className="pt-4">
              <div className="inline-flex items-center gap-3 bg-accent-50/10 px-6 py-4 rounded-lg border-l-4 border-accent-100">
                <Heart className="text-accent-100" size={24} />
                <p className="font-elegant text-xl text-primary-400 italic">
                  "Hương vị tuyệt vời từ trái tim đến bàn ăn"
                </p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="about-image relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
                alt="Nhà hàng Phúc Hưng Thịnh"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent-100 rounded-2xl -z-10" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary-300 rounded-2xl -z-10" />
            </div>

            {/* Floating Badge */}
            <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm px-6 py-4 rounded-xl shadow-lg">
              <div className="font-display text-3xl font-bold text-accent-100">10+</div>
              <div className="font-body text-sm text-neutral-600">Năm Phục Vụ</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
