import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { User, Phone, MapPin, Mail, MessageSquare, Calendar, Users, CheckCircle } from 'lucide-react';

const CheckoutPage = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [orderType, setOrderType] = useState('delivery'); // 'delivery' or 'reservation'
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    note: '',
    // For reservation
    reservationDate: '',
    reservationTime: '',
    numberOfPeople: 2,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Here you would normally send the order to your backend
    console.log('Order submitted:', {
      orderType,
      formData,
      cart,
      total: getCartTotal(),
    });

    setOrderSuccess(true);
    clearCart();
    setIsSubmitting(false);

    // Redirect after 3 seconds
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (cart.length === 0 && !orderSuccess) {
    return (
      <div className="min-h-screen bg-neutral-50 pt-20 pb-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-primary-400 mb-4">
            Giỏ hàng trống
          </h2>
          <p className="font-body text-neutral-600 mb-8">
            Vui lòng thêm sản phẩm vào giỏ hàng trước khi đặt hàng
          </p>
          <button
            onClick={() => navigate('/menu')}
            className="bg-accent-100 hover:bg-accent-200 text-white font-body font-semibold px-8 py-3 rounded-full transition-all"
          >
            Xem Thực Đơn
          </button>
        </div>
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <CheckCircle size={80} className="mx-auto text-green-500 mb-6" />
          <h2 className="font-display text-3xl font-bold text-primary-400 mb-4">
            Đặt Hàng Thành Công!
          </h2>
          <p className="font-body text-neutral-600 mb-4">
            Cảm ơn bạn đã đặt hàng tại PHÚC HƯNG THỊNH.
          </p>
          <p className="font-body text-neutral-600 mb-8">
            Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.
          </p>
          <p className="font-body text-sm text-neutral-500">
            Đang chuyển hướng về trang chủ...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 pt-8 pb-20">
      <div className="container mx-auto px-4">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-400 mb-8 text-center">
          Đặt Hàng
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              {/* Order Type Selection */}
              <div className="mb-8">
                <h2 className="font-display text-2xl font-bold text-primary-400 mb-4">
                  Loại Đơn Hàng
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`p-4 rounded-lg border-2 font-body font-semibold transition-all ${
                      orderType === 'delivery'
                        ? 'border-accent-100 bg-accent-100 text-white'
                        : 'border-neutral-200 hover:border-accent-100'
                    }`}
                  >
                    Đặt Hàng Giao
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('reservation')}
                    className={`p-4 rounded-lg border-2 font-body font-semibold transition-all ${
                      orderType === 'reservation'
                        ? 'border-accent-100 bg-accent-100 text-white'
                        : 'border-neutral-200 hover:border-accent-100'
                    }`}
                  >
                    Đặt Bàn
                  </button>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit}>
                <h2 className="font-display text-2xl font-bold text-primary-400 mb-6">
                  Thông Tin Liên Hệ
                </h2>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="flex items-center gap-2 font-body font-semibold text-neutral-700 mb-2">
                      <User size={20} />
                      Họ và Tên *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-accent-50 focus:outline-none font-body"
                      placeholder="Nguyễn Văn A"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="flex items-center gap-2 font-body font-semibold text-neutral-700 mb-2">
                      <Phone size={20} />
                      Số Điện Thoại *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-accent-50 focus:outline-none font-body"
                      placeholder="0123 456 789"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="flex items-center gap-2 font-body font-semibold text-neutral-700 mb-2">
                      <Mail size={20} />
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-accent-50 focus:outline-none font-body"
                      placeholder="email@example.com"
                    />
                  </div>

                  {/* Conditional Fields */}
                  {orderType === 'delivery' ? (
                    <div>
                      <label className="flex items-center gap-2 font-body font-semibold text-neutral-700 mb-2">
                        <MapPin size={20} />
                        Địa Chỉ Giao Hàng *
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-accent-50 focus:outline-none font-body"
                        placeholder="123 Đường ABC, Quận XYZ, TP.HCM"
                      />
                    </div>
                  ) : (
                    <>
                      {/* Reservation Date */}
                      <div>
                        <label className="flex items-center gap-2 font-body font-semibold text-neutral-700 mb-2">
                          <Calendar size={20} />
                          Ngày Đặt Bàn *
                        </label>
                        <input
                          type="date"
                          name="reservationDate"
                          value={formData.reservationDate}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-accent-50 focus:outline-none font-body"
                        />
                      </div>

                      {/* Reservation Time */}
                      <div>
                        <label className="flex items-center gap-2 font-body font-semibold text-neutral-700 mb-2">
                          <Calendar size={20} />
                          Giờ Đặt Bàn *
                        </label>
                        <input
                          type="time"
                          name="reservationTime"
                          value={formData.reservationTime}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-accent-50 focus:outline-none font-body"
                        />
                      </div>

                      {/* Number of People */}
                      <div>
                        <label className="flex items-center gap-2 font-body font-semibold text-neutral-700 mb-2">
                          <Users size={20} />
                          Số Người
                        </label>
                        <input
                          type="number"
                          name="numberOfPeople"
                          value={formData.numberOfPeople}
                          onChange={handleInputChange}
                          min="1"
                          className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-accent-50 focus:outline-none font-body"
                        />
                      </div>
                    </>
                  )}

                  {/* Note */}
                  <div>
                    <label className="flex items-center gap-2 font-body font-semibold text-neutral-700 mb-2">
                      <MessageSquare size={20} />
                      Ghi Chú
                    </label>
                    <textarea
                      name="note"
                      value={formData.note}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:border-accent-50 focus:outline-none font-body resize-none"
                      placeholder="Yêu cầu đặc biệt của bạn..."
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full mt-8 bg-accent-100 hover:bg-accent-200 text-white font-body font-semibold py-4 rounded-lg transition-all shadow-lg ${
                    isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? 'Đang Xử Lý...' : 'Xác Nhận Đặt Hàng'}
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="font-display text-2xl font-bold text-primary-400 mb-6">
                Đơn Hàng Của Bạn
              </h2>

              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-body font-semibold text-sm text-neutral-800">
                        {item.name}
                      </h4>
                      <p className="text-xs text-neutral-500">x{item.quantity}</p>
                      <p className="text-sm font-bold text-accent-100">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-neutral-200 pt-4 space-y-2">
                <div className="flex justify-between font-body">
                  <span className="text-neutral-600">Tạm tính:</span>
                  <span className="font-semibold">{formatPrice(getCartTotal())}</span>
                </div>
                <div className="flex justify-between font-body">
                  <span className="text-neutral-600">Phí vận chuyển:</span>
                  <span className="font-semibold">
                    {orderType === 'delivery' ? formatPrice(30000) : formatPrice(0)}
                  </span>
                </div>
                <div className="flex justify-between font-display text-xl font-bold pt-4 border-t border-neutral-200">
                  <span className="text-primary-400">Tổng cộng:</span>
                  <span className="text-accent-100">
                    {formatPrice(
                      getCartTotal() + (orderType === 'delivery' ? 30000 : 0)
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
