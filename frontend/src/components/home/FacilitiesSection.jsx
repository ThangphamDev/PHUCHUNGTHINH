import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ParkingCircle,
  Wifi,
  AirVent,
  Volume2,
  Users,
  Baby,
  CreditCard,
  Shield,
  Utensils,
  Clock,
  PackageCheck,
  HeartHandshake,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FacilitiesSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.facility-card', {
        scrollTrigger: {
          trigger: '.facilities-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        y: 60,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.7)',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const facilities = [
    {
      icon: <ParkingCircle size={36} />,
      title: 'Bãi Đỗ Xe Rộng Rãi',
      description: 'Bãi đậu xe ô tô và xe máy miễn phí, có mái che, an toàn 24/7',
      color: 'blue',
    },
    {
      icon: <Wifi size={36} />,
      title: 'WiFi Tốc Độ Cao',
      description: 'Kết nối internet miễn phí, ổn định, phục vụ làm việc và giải trí',
      color: 'purple',
    },
    {
      icon: <AirVent size={36} />,
      title: 'Không Gian Mát Mẻ',
      description: 'Hệ thống điều hòa hiện đại, thông thoáng, thoải mái quanh năm',
      color: 'cyan',
    },
    {
      icon: <Utensils size={36} />,
      title: 'Thực Đơn Đa Dạng',
      description: 'Hơn 100+ món ăn, thức uống đa dạng phù hợp mọi khẩu vị',
      color: 'orange',
    },
    {
      icon: <Users size={36} />,
      title: 'Phòng Riêng VIP',
      description: 'Không gian riêng tư cho gia đình, họp mặt công ty, sự kiện',
      color: 'pink',
    },
    {
      icon: <Volume2 size={36} />,
      title: 'Hệ Thống Âm Thanh',
      description: 'Âm thanh chuyên nghiệp, phục vụ sự kiện, tiệc tùng',
      color: 'red',
    },
    {
      icon: <Baby size={36} />,
      title: 'Khu Vui Chơi Trẻ Em',
      description: 'Góc vui chơi an toàn, đồ chơi phong phú cho các bé',
      color: 'yellow',
    },
    {
      icon: <CreditCard size={36} />,
      title: 'Thanh Toán Đa Dạng',
      description: 'Chấp nhận tiền mặt, chuyển khoản, thẻ ATM, ví điện tử',
      color: 'green',
    },
    {
      icon: <Shield size={36} />,
      title: 'An Toàn Vệ Sinh',
      description: 'Cam kết vệ sinh an toàn thực phẩm 5 sao, chứng nhận ATTP',
      color: 'teal',
    },
    {
      icon: <Clock size={36} />,
      title: 'Phục Vụ Nhanh Chóng',
      description: 'Đội ngũ nhân viên nhiệt tình, chuyên nghiệp, phục vụ chu đáo',
      color: 'indigo',
    },
    {
      icon: <PackageCheck size={36} />,
      title: 'Giao Hàng Tận Nơi',
      description: 'Dịch vụ giao hàng tận nhà, đảm bảo chất lượng món ăn',
      color: 'violet',
    },
    {
      icon: <HeartHandshake size={36} />,
      title: 'Phục Vụ Sự Kiện',
      description: 'Tổ chức tiệc cưới, sinh nhật, hội nghị, team building',
      color: 'rose',
    },
  ];

  const colorClasses = {
    blue: 'from-blue-400 to-blue-600',
    purple: 'from-purple-400 to-purple-600',
    cyan: 'from-cyan-400 to-cyan-600',
    orange: 'from-orange-400 to-orange-600',
    pink: 'from-pink-400 to-pink-600',
    red: 'from-red-400 to-red-600',
    yellow: 'from-yellow-400 to-yellow-600',
    green: 'from-green-400 to-green-600',
    teal: 'from-teal-400 to-teal-600',
    indigo: 'from-indigo-400 to-indigo-600',
    violet: 'from-violet-400 to-violet-600',
    rose: 'from-rose-400 to-rose-600',
  };

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-neutral-50 to-neutral-100">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-body text-accent-100 font-semibold uppercase tracking-wider text-sm mb-2">
            Tiện Ích Đẳng Cấp
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
            Trải Nghiệm Hoàn Hảo Từng Chi Tiết
          </h2>
          <p className="font-body text-lg text-neutral-600 max-w-2xl mx-auto">
            Chúng tôi cam kết mang đến dịch vụ tốt nhất với đầy đủ tiện nghi hiện đại
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="facilities-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {facilities.map((facility, index) => (
            <div
              key={index}
              className="facility-card group bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon with Gradient */}
              <div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${
                  colorClasses[facility.color]
                } flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                {facility.icon}
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-bold text-primary-400 mb-2">
                {facility.title}
              </h3>
              <p className="font-body text-neutral-600 leading-relaxed">
                {facility.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Highlight */}
        <div className="mt-16 bg-gradient-to-r from-accent-100 to-accent-200 rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl">
          <h3 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Không Gian Nghỉ Dưỡng Lý Tưởng
          </h3>
          <p className="font-body text-lg md:text-xl mb-6 opacity-90 max-w-3xl mx-auto">
            Với vị trí thuận lợi ngay cạnh Khu Du Lịch Đảo Chè Thanh Chương, bãi đỗ xe rộng rãi,
            mát mẻ, Phúc Hưng Thịnh là điểm dừng chân hoàn hảo cho mọi hành trình
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+84123456789"
              className="bg-white text-accent-100 hover:bg-neutral-100 font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Liên Hệ Ngay: 0123 456 789
            </a>
            <a
              href="#location"
              className="bg-primary-400 hover:bg-primary-500 text-white font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Xem Bản Đồ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
