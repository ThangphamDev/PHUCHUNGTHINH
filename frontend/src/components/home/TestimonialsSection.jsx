import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sectionRef = useRef(null);
  const autoPlayRef = useRef(null);

  const testimonials = [
    {
      name: 'Nguyễn Văn An',
      role: 'Doanh Nhân',
      avatar: 'https://i.pravatar.cc/150?img=12',
      rating: 5,
      comment: 'Không gian nhà hàng rất sang trọng và ấm cúng. Món ăn ngon tuyệt vời, đặc biệt là món cơm lam và gà đồi. Nhân viên phục vụ nhiệt tình, chuyên nghiệp. Sẽ quay lại nhiều lần nữa!',
      date: '2 tuần trước',
    },
    {
      name: 'Trần Thị Bình',
      role: 'Giáo Viên',
      avatar: 'https://i.pravatar.cc/150?img=5',
      rating: 5,
      comment: 'Cafe ở đây thơm ngon, không gian rất đẹp và yên tĩnh, phù hợp để làm việc hoặc gặp gỡ bạn bè. WiFi nhanh, điều hòa mát mẻ. Giá cả hợp lý, sẽ giới thiệu bạn bè đến đây!',
      date: '1 tháng trước',
    },
    {
      name: 'Lê Minh Cường',
      role: 'Kỹ Sư',
      avatar: 'https://i.pravatar.cc/150?img=33',
      rating: 5,
      comment: 'Gia đình tôi rất thích không gian ở đây. Bãi đỗ xe rộng rãi, tiện lợi. Món ăn đa dạng, phù hợp với cả người lớn và trẻ em. Đặc biệt có khu vui chơi cho bé nữa. Rất hài lòng!',
      date: '3 tuần trước',
    },
    {
      name: 'Phạm Thu Hương',
      role: 'Blogger Du Lịch',
      avatar: 'https://i.pravatar.cc/150?img=9',
      rating: 5,
      comment: 'Vị trí tuyệt vời ngay cạnh đảo chè Thanh Chương. Trà xanh đóng gói ở đây rất chất lượng, mình đã mua về làm quà. Không gian chụp hình rất đẹp, view thiên nhiên tuyệt vời!',
      date: '1 tuần trước',
    },
    {
      name: 'Hoàng Đức Tuấn',
      role: 'Marketing Manager',
      avatar: 'https://i.pravatar.cc/150?img=15',
      rating: 5,
      comment: 'Đã tổ chức tiệc công ty ở đây, rất hài lòng với dịch vụ. Phòng VIP rộng rãi, hệ thống âm thanh tốt, menu đa dạng. Nhân viên hỗ trợ nhiệt tình. Giá cả cạnh tranh. Chắc chắn sẽ quay lại!',
      date: '2 tháng trước',
    },
    {
      name: 'Võ Thị Mai',
      role: 'Freelancer',
      avatar: 'https://i.pravatar.cc/150?img=20',
      rating: 5,
      comment: 'Mình hay đến đây để làm việc. Không gian yên tĩnh, WiFi cực nhanh, điều hòa mát mẻ. Cafe ngon, giá hợp lý. Nhân viên không làm phiền khách, rất thoải mái. Highly recommended!',
      date: '3 ngày trước',
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-play
  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, []);

  // Reset auto-play on manual navigation
  const handleManualNav = (direction) => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
    direction === 'next' ? nextSlide() : prevSlide();
    autoPlayRef.current = setInterval(nextSlide, 5000);
  };

  // GSAP Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonials-header', {
        scrollTrigger: {
          trigger: '.testimonials-header',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-primary-50 via-coffee-50 to-primary-100">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="testimonials-header text-center mb-16">
          <p className="font-body text-accent-100 font-semibold uppercase tracking-wider text-sm mb-2">
            Đánh Giá Từ Khách Hàng
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
            Họ Nói Gì Về Chúng Tôi
          </h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-yellow-400 fill-yellow-400" size={24} />
            ))}
          </div>
          <p className="font-body text-lg text-neutral-600">
            4.9/5 sao từ hơn 500+ đánh giá
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="max-w-5xl mx-auto relative">
          {/* Main Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 text-accent-50/10">
              <Quote size={120} fill="currentColor" />
            </div>

            {/* Content */}
            <div className="relative z-10">
              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-yellow-400" size={20} />
                ))}
              </div>

              {/* Comment */}
              <blockquote className="font-elegant text-xl md:text-2xl text-neutral-700 leading-relaxed mb-8 italic">
                "{testimonials[currentSlide].comment}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonials[currentSlide].avatar}
                  alt={testimonials[currentSlide].name}
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-accent-50/20"
                />
                <div>
                  <h4 className="font-display text-xl font-bold text-primary-400">
                    {testimonials[currentSlide].name}
                  </h4>
                  <p className="font-body text-neutral-600">
                    {testimonials[currentSlide].role}
                  </p>
                  <p className="font-body text-sm text-neutral-400">
                    {testimonials[currentSlide].date}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => handleManualNav('prev')}
              className="bg-white hover:bg-accent-100 hover:text-white text-neutral-700 p-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentSlide(index);
                    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
                    autoPlayRef.current = setInterval(nextSlide, 5000);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide
                      ? 'w-8 bg-accent-100'
                      : 'w-2 bg-neutral-300 hover:bg-neutral-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => handleManualNav('next')}
              className="bg-white hover:bg-accent-100 hover:text-white text-neutral-700 p-3 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Small Previews */}
          <div className="hidden lg:flex justify-center gap-4 mt-8">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <div
                key={index}
                className={`bg-white/60 backdrop-blur-sm rounded-xl p-4 cursor-pointer transition-all hover:bg-white hover:shadow-lg ${
                  index === currentSlide ? 'ring-2 ring-accent-100' : ''
                }`}
                onClick={() => {
                  setCurrentSlide(index);
                  if (autoPlayRef.current) clearInterval(autoPlayRef.current);
                  autoPlayRef.current = setInterval(nextSlide, 5000);
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h5 className="font-display text-sm font-bold text-primary-400">
                      {testimonial.name}
                    </h5>
                    <p className="font-body text-xs text-neutral-600">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-yellow-400" size={12} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
