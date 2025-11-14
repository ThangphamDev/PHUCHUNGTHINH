import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        delay: 0.3,
      })
        .from(
          subtitleRef.current,
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.5'
        )
        .from(
          ctaRef.current.children,
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.2,
          },
          '-=0.4'
        )
        .from(
          scrollRef.current,
          {
            y: -20,
            opacity: 0,
            duration: 0.6,
          },
          '-=0.2'
        );

      // Scroll indicator animation
      gsap.to(scrollRef.current, {
        y: 10,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-primary-100 to-coffee-100"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-50 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-300 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="container relative z-10 text-center px-4">
        <h1
          ref={titleRef}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-400 mb-6"
        >
          PHÚC <span className="text-accent-50">HƯNG</span> THỊNH
        </h1>

        <p
          ref={subtitleRef}
          className="font-elegant text-xl md:text-3xl lg:text-4xl text-primary-300 mb-4 max-w-3xl mx-auto"
        >
          Hương vị tinh tế - Không gian sang trọng
        </p>

        <p className="font-body text-base md:text-lg text-neutral-600 mb-12 max-w-2xl mx-auto">
          Trải nghiệm ẩm thực đẳng cấp với thực đơn đa dạng từ nhà hàng cao cấp,
          không gian cafe ấm cúng đến hương vị trà truyền thống
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/menu"
            className="bg-accent-100 hover:bg-accent-200 text-white font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Xem Thực Đơn
          </Link>
          <Link
            to="/booking"
            className="bg-white hover:bg-neutral-50 text-primary-400 border-2 border-primary-400 font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Đặt Bàn Ngay
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center cursor-pointer"
        onClick={() => {
          document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="font-body text-sm text-neutral-600 mb-2">Khám phá thêm</span>
        <ChevronDown className="text-accent-50" size={32} />
      </div>
    </section>
  );
};

export default HeroSection;
