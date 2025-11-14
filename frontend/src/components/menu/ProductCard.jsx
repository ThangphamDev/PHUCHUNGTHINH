import { useState } from 'react';
import { ShoppingCart, Plus } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  };

  const getCategoryColor = (category) => {
    const colors = {
      restaurant: 'restaurant',
      coffee: 'coffee',
      tea: 'primary',
    };
    return colors[category] || 'primary';
  };

  const categoryColor = getCategoryColor(product.category);

  return (
    <div
      className="product-card bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Category Badge */}
        <div className={`absolute top-3 left-3 bg-${categoryColor}-400 text-${categoryColor}-50 px-3 py-1 rounded-full text-xs font-body font-semibold`}>
          {product.category === 'restaurant' && 'Nhà Hàng'}
          {product.category === 'coffee' && 'Coffee'}
          {product.category === 'tea' && 'Tea'}
        </div>

        {/* Add to Cart Button - Appears on Hover */}
        <button
          onClick={() => onAddToCart(product)}
          className={`absolute bottom-3 right-3 bg-white hover:bg-accent-50 text-primary-400 hover:text-white p-3 rounded-full shadow-lg transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
          aria-label="Thêm vào giỏ hàng"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display text-lg font-bold text-primary-400 mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="font-body text-sm text-neutral-600 mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Price & Action */}
        <div className="flex items-center justify-between">
          <span className={`font-display text-xl font-bold text-${categoryColor}-400`}>
            {formatPrice(product.price)}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            className={`bg-${categoryColor}-400 hover:bg-${categoryColor}-500 text-white p-2 rounded-lg transition-all transform hover:scale-110 shadow-md`}
            aria-label="Thêm vào giỏ hàng"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
