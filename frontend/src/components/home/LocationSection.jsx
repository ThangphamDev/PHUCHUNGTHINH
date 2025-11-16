import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Clock, Navigation, Facebook } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const LocationSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-card', {
        scrollTrigger: {
          trigger: '.contact-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
      });

      gsap.from('.map-container', {
        scrollTrigger: {
          trigger: '.map-container',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        scale: 0.9,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const contactInfo = [
    {
      icon: <MapPin size={28} />,
      title: 'Địa Chỉ',
      content: 'Ngay cạnh Khu Du Lịch Đảo Chè Thanh Chương, Nghệ An',
      link: 'https://maps.google.com',
      color: 'red',
    },
    {
      icon: <Phone size={28} />,
      title: 'Điện Thoại',
      content: '0123 456 789',
      link: 'tel:+84123456789',
      color: 'green',
    },
    {
      icon: <Mail size={28} />,
      title: 'Email',
      content: 'info@phuchungtinh.vn',
      link: 'mailto:info@phuchungtinh.vn',
      color: 'blue',
    },
    {
      icon: <Clock size={28} />,
      title: 'Giờ Mở Cửa',
      content: '7:00 - 22:00 (Tất cả các ngày)',
      link: null,
      color: 'orange',
    },
  ];

  const colorClasses = {
    red: 'from-red-400 to-red-600',
    green: 'from-green-400 to-green-600',
    blue: 'from-blue-400 to-blue-600',
    orange: 'from-orange-400 to-orange-600',
  };

  return (
    <section id="location" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-body text-accent-100 font-semibold uppercase tracking-wider text-sm mb-2">
            Liên Hệ & Địa Chỉ
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
            Ghé Thăm Chúng Tôi
          </h2>
          <p className="font-body text-lg text-neutral-600 max-w-2xl mx-auto">
            Chúng tôi luôn chào đón bạn đến với Phúc Hưng Thịnh
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="contact-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <div key={index} className="contact-card">
              {info.link ? (
                <a
                  href={info.link}
                  target={info.link.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="block bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${
                      colorClasses[info.color]
                    } flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}
                  >
                    {info.icon}
                  </div>
                  <h3 className="font-display text-lg font-bold text-primary-400 mb-2">
                    {info.title}
                  </h3>
                  <p className="font-body text-neutral-600 group-hover:text-accent-100 transition-colors">
                    {info.content}
                  </p>
                </a>
              ) : (
                <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-2xl p-6 shadow-md">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${
                      colorClasses[info.color]
                    } flex items-center justify-center text-white mb-4`}
                  >
                    {info.icon}
                  </div>
                  <h3 className="font-display text-lg font-bold text-primary-400 mb-2">
                    {info.title}
                  </h3>
                  <p className="font-body text-neutral-600">
                    {info.content}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Map and Social Media Section */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2 map-container">
            <div className="bg-neutral-100 rounded-2xl overflow-hidden shadow-xl h-[400px] relative group">
              {/* Placeholder for Google Maps Embed */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.096752916889!2d105.84080731540284!3d21.028511993390934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab953357c995%3A0x7c34ddc87a47f2cd!2zSMOgIE7hu5lp!5e0!3m2!1svi!2s!4v1234567890123!5m2!1svi!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vị trí Phúc Hưng Thịnh"
                className="grayscale group-hover:grayscale-0 transition-all duration-500"
              />

              {/* Overlay with CTA */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-display font-bold text-primary-400 mb-1">
                      Phúc Hưng Thịnh Restaurant
                    </h4>
                    <p className="font-body text-sm text-neutral-600">
                      Ngay cạnh Đảo Chè Thanh Chương
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 bg-accent-100 hover:bg-accent-200 text-white p-2 rounded-lg transition-colors"
                    aria-label="Chỉ đường"
                  >
                    <Navigation size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media & Quick Actions */}
          <div className="space-y-6">
            {/* Social Media Card */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg">
              <h3 className="font-display text-xl font-bold text-primary-400 mb-4">
                Kết Nối Với Chúng Tôi
              </h3>

              <a
                href="https://www.facebook.com/profile.php?id=61569973273212"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl transition-colors group mb-3"
              >
                <Facebook size={24} />
                <div className="flex-1">
                  <div className="font-semibold">Facebook</div>
                  <div className="text-xs opacity-90">Theo dõi fanpage</div>
                </div>
              </a>

              <p className="font-body text-sm text-neutral-600 mb-4">
                Theo dõi chúng tôi để cập nhật những món mới, ưu đãi đặc biệt và sự kiện hấp dẫn!
              </p>
            </div>

            {/* Quick Actions Card */}
            <div className="bg-gradient-to-br from-accent-50/20 to-accent-100/20 rounded-2xl p-6 shadow-lg">
              <h3 className="font-display text-xl font-bold text-primary-400 mb-4">
                Đặt Bàn Nhanh
              </h3>

              <div className="space-y-3">
                <a
                  href="tel:+84123456789"
                  className="block bg-green-600 hover:bg-green-700 text-white text-center px-4 py-3 rounded-xl transition-colors font-semibold"
                >
                  <Phone className="inline mr-2" size={18} />
                  Gọi Ngay
                </a>

                <a
                  href="/checkout?type=reservation"
                  className="block bg-accent-100 hover:bg-accent-200 text-white text-center px-4 py-3 rounded-xl transition-colors font-semibold"
                >
                  Đặt Bàn Online
                </a>
              </div>

              <p className="font-body text-sm text-neutral-600 mt-4 text-center">
                Hỗ trợ đặt bàn 24/7
              </p>
            </div>

            {/* Parking Info */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-green-600 text-white rounded-full mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                  </svg>
                </div>
                <h4 className="font-display font-bold text-primary-400 mb-1">
                  Bãi Đỗ Xe Miễn Phí
                </h4>
                <p className="font-body text-sm text-neutral-600">
                  Rộng rãi, mát mẻ, an toàn 24/7
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
