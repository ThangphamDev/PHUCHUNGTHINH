import { useEffect } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartSidebar = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    getCartTotal,
  } = useCart();

  const navigate = useNavigate();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-neutral-200">
            <h2 className="text-2xl font-display font-bold text-neutral-800">
              Giỏ Hàng
            </h2>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
              aria-label="Đóng giỏ hàng"
            >
              <X size={24} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag size={64} className="text-neutral-300 mb-4" />
                <h3 className="text-xl font-display font-semibold text-neutral-700 mb-2">
                  Giỏ hàng trống
                </h3>
                <p className="text-neutral-500">
                  Hãy thêm sản phẩm vào giỏ hàng của bạn
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 bg-neutral-50 rounded-lg hover:shadow-md transition-shadow"
                  >
                    {/* Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />

                    {/* Info */}
                    <div className="flex-1">
                      <h4 className="font-body font-semibold text-neutral-800 mb-1">
                        {item.name}
                      </h4>
                      <p className="text-sm text-neutral-600 mb-2">
                        {item.category}
                      </p>
                      <p className="text-accent-100 font-bold">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1 text-neutral-400 hover:text-accent-100 transition-colors"
                        aria-label="Xóa sản phẩm"
                      >
                        <Trash2 size={18} />
                      </button>

                      <div className="flex items-center gap-2 bg-white rounded-lg border border-neutral-200">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="p-1 hover:bg-neutral-100 rounded-l-lg transition-colors"
                          aria-label="Giảm số lượng"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="p-1 hover:bg-neutral-100 rounded-r-lg transition-colors"
                          aria-label="Tăng số lượng"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t border-neutral-200 p-6 space-y-4">
              {/* Total */}
              <div className="flex items-center justify-between text-lg">
                <span className="font-body font-semibold text-neutral-700">
                  Tổng cộng:
                </span>
                <span className="font-display font-bold text-2xl text-accent-100">
                  {formatPrice(getCartTotal())}
                </span>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full bg-accent-100 hover:bg-accent-200 text-white font-body font-semibold py-4 rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                Đặt Hàng Ngay
              </button>

              {/* Continue Shopping */}
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-body font-semibold py-3 rounded-lg transition-colors"
              >
                Tiếp Tục Mua Sắm
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
