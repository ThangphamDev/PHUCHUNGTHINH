import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-item', {
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.7)',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80',
      title: 'Không gian nhà hàng sang trọng',
      category: 'Nhà Hàng',
    },
    {
      url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
      title: 'Món ăn tinh tế',
      category: 'Ẩm Thực',
    },
    {
      url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80',
      title: 'Không gian cafe hiện đại',
      category: 'Cafe',
    },
    {
      url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=1200&q=80',
      title: 'Ly cafe đậm đà',
      category: 'Cafe',
    },
    {
      url: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1200&q=80',
      title: 'Trà xanh nguyên chất',
      category: 'Trà',
    },
    {
      url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200&q=80',
      title: 'Món ăn đặc sắc',
      category: 'Ẩm Thực',
    },
    {
      url: 'https://images.unsplash.com/photo-1563789031959-4c02bcb41319?w=1200&q=80',
      title: 'Đảo chè Thanh Chương',
      category: 'Du Lịch',
    },
    {
      url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80',
      title: 'Pizza đặc biệt',
      category: 'Ẩm Thực',
    },
    {
      url: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=1200&q=80',
      title: 'Phòng trà truyền thống',
      category: 'Trà',
    },
  ];

  const openLightbox = (index) => {
    setSelectedImage(galleryImages[index]);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const newIndex = (currentIndex + 1) % galleryImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(galleryImages[newIndex]);
  };

  const prevImage = () => {
    const newIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(galleryImages[newIndex]);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') closeLightbox();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, currentIndex]);

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-body text-accent-100 font-semibold uppercase tracking-wider text-sm mb-2">
            Thư Viện Ảnh
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
            Khoảnh Khắc Đáng Nhớ
          </h2>
          <p className="font-body text-lg text-neutral-600 max-w-2xl mx-auto">
            Khám phá không gian và món ăn tuyệt vời tại Phúc Hưng Thịnh
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="gallery-item relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow aspect-[4/3]"
              onClick={() => openLightbox(index)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <span className="inline-block bg-accent-100 text-white text-xs font-semibold px-3 py-1 rounded-full mb-2">
                    {image.category}
                  </span>
                  <h3 className="font-display text-lg font-bold">
                    {image.title}
                  </h3>
                </div>
                <div className="absolute top-4 right-4">
                  <Maximize2 className="text-white" size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="bg-primary-400 hover:bg-primary-500 text-white font-body font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
            Xem Thêm Hình Ảnh
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-accent-100 transition-colors z-10"
            aria-label="Close"
          >
            <X size={40} />
          </button>

          {/* Previous Button */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-accent-100 transition-colors bg-black/50 hover:bg-black/70 p-3 rounded-full"
            aria-label="Previous"
          >
            <ChevronLeft size={32} />
          </button>

          {/* Next Button */}
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-accent-100 transition-colors bg-black/50 hover:bg-black/70 p-3 rounded-full"
            aria-label="Next"
          >
            <ChevronRight size={32} />
          </button>

          {/* Image */}
          <div className="max-w-6xl w-full">
            <img
              src={selectedImage.url}
              alt={selectedImage.title}
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
            />
            <div className="text-center mt-4 text-white">
              <span className="inline-block bg-accent-100 text-white text-sm font-semibold px-4 py-1 rounded-full mb-2">
                {selectedImage.category}
              </span>
              <h3 className="font-display text-2xl font-bold">
                {selectedImage.title}
              </h3>
              <p className="font-body text-sm text-white/70 mt-2">
                {currentIndex + 1} / {galleryImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
