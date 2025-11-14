import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Filter } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/menu/ProductCard';

gsap.registerPlugin(ScrollTrigger);

const MenuPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const productsRef = useRef(null);

  const { addToCart } = useCart();

  const categories = [
    { id: 'all', name: 'Tất Cả', color: 'primary' },
    { id: 'restaurant', name: 'Nhà Hàng', color: 'restaurant' },
    { id: 'coffee', name: 'Coffee', color: 'coffee' },
    { id: 'tea', name: 'Tea', color: 'primary' },
  ];

  // Mock data - Sẽ được thay thế bằng API call
  const products = [
    // Restaurant
    {
      id: 1,
      name: 'Bò Bít Tết Wagyu',
      description: 'Thịt bò Wagyu A5 nhập khẩu Nhật Bản, nướng chín vừa',
      price: 850000,
      category: 'restaurant',
      image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&q=80',
    },
    {
      id: 2,
      name: 'Tôm Hùm Alaska Nướng',
      description: 'Tôm hùm Alaska tươi sống, nướng bơ tỏi thơm lừng',
      price: 1200000,
      category: 'restaurant',
      image: 'https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?w=500&q=80',
    },
    {
      id: 3,
      name: 'Cá Hồi Teriyaki',
      description: 'Phi lê cá hồi Na Uy, sốt Teriyaki đặc trưng',
      price: 380000,
      category: 'restaurant',
      image: 'https://images.unsplash.com/photo-1580959375944-3f9a6e0c8e60?w=500&q=80',
    },
    {
      id: 4,
      name: 'Pasta Truffle',
      description: 'Mì Ý spaghetti với nấm truffle cao cấp',
      price: 320000,
      category: 'restaurant',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&q=80',
    },

    // Coffee
    {
      id: 5,
      name: 'Espresso',
      description: 'Cà phê Espresso đậm đà từ hạt Arabica rang vừa',
      price: 45000,
      category: 'coffee',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&q=80',
    },
    {
      id: 6,
      name: 'Cappuccino',
      description: 'Espresso kết hợp sữa tươi và bọt sữa mịn màng',
      price: 55000,
      category: 'coffee',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&q=80',
    },
    {
      id: 7,
      name: 'Latte Macchiato',
      description: 'Latte ngọt ngào với họa tiết nghệ thuật độc đáo',
      price: 60000,
      category: 'coffee',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80',
    },
    {
      id: 8,
      name: 'Cold Brew',
      description: 'Cà phê ủ lạnh 24h, vị ngọt tự nhiên',
      price: 65000,
      category: 'coffee',
      image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500&q=80',
    },

    // Tea
    {
      id: 9,
      name: 'Trà Ô Long Đài Loan',
      description: 'Trà Ô Long cao cấp từ Đài Loan, hương thơm thanh khiết',
      price: 80000,
      category: 'tea',
      image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=500&q=80',
    },
    {
      id: 10,
      name: 'Trà Sencha Nhật Bản',
      description: 'Trà xanh Sencha nguyên chất từ Nhật Bản',
      price: 95000,
      category: 'tea',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80',
    },
    {
      id: 11,
      name: 'Trà Hoa Cúc Mật',
      description: 'Trà hoa cúc mật ong, thanh mát giải nhiệt',
      price: 50000,
      category: 'tea',
      image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500&q=80',
    },
    {
      id: 12,
      name: 'Trà Hoa Đào',
      description: 'Trà hoa đào thơm ngọt, nhiều vitamin C',
      price: 55000,
      category: 'tea',
      image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500&q=80',
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    if (searchParams.get('category')) {
      setSelectedCategory(searchParams.get('category'));
    }
  }, [searchParams]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.product-card', {
        scrollTrigger: {
          trigger: productsRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, productsRef);

    return () => ctx.revert();
  }, [selectedCategory, searchQuery]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 pt-8 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-4">
            Thực Đơn
          </h1>
          <p className="font-body text-lg text-neutral-600 max-w-2xl mx-auto">
            Khám phá các món ăn và thức uống đặc sắc của chúng tôi
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-12">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-4 mb-6">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`px-6 py-3 rounded-full font-body font-semibold transition-all transform hover:scale-105 ${
                  selectedCategory === category.id
                    ? `bg-${category.color}-400 text-white shadow-lg`
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Tìm kiếm món ăn, đồ uống..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-neutral-200 rounded-full focus:border-accent-50 focus:outline-none font-body"
            />
          </div>
        </div>

        {/* Products Grid */}
        <div ref={productsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <Filter size={64} className="mx-auto text-neutral-300 mb-4" />
              <h3 className="font-display text-2xl font-semibold text-neutral-700 mb-2">
                Không tìm thấy sản phẩm
              </h3>
              <p className="font-body text-neutral-500">
                Thử tìm kiếm với từ khóa khác hoặc chọn danh mục khác
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
