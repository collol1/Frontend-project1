import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    ho_ten: user?.ho_ten || '',
    email: user?.email || '',
    dien_thoai: user?.dien_thoai || '',
    dia_chi: user?.dia_chi || '',
    ghi_chu: ''
  });
  
  const [loading, setLoading] = useState(false);
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Giả lập gửi đơn hàng
      setTimeout(() => {
        console.log('Đơn hàng đã đặt:', {
          ...formData,
          items: cartItems,
          total: getCartTotal()
        });
        
        clearCart();
        setLoading(false);
        navigate('/order-success');
      }, 2000);
    } catch (error) {
      console.error('Lỗi khi đặt hàng:', error);
      setLoading(false);
    }
  };
  
  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Giỏ hàng trống</h1>
          <p className="text-gray-600 mb-6">Bạn cần thêm sản phẩm vào giỏ hàng trước khi thanh toán</p>
          <Button onClick={() => navigate('/products')}>
            Tiếp tục mua sắm
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">Thanh toán</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-6">Thông tin giao hàng</h2>
            
            <div className="space-y-4">
              <Input
                label="Họ và tên"
                name="ho_ten"
                value={formData.ho_ten}
                onChange={handleInputChange}
                required
              />
              
              <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              
              <Input
                label="Số điện thoại"
                name="dien_thoai"
                value={formData.dien_thoai}
                onChange={handleInputChange}
                required
              />
              
              <Input
                label="Địa chỉ"
                name="dia_chi"
                value={formData.dia_chi}
                onChange={handleInputChange}
                required
              />
              
              <Input
                label="Ghi chú (tùy chọn)"
                name="ghi_chu"
                value={formData.ghi_chu}
                onChange={handleInputChange}
                as="textarea"
                rows={3}
              />
            </div>
            
            <Button
              type="submit"
              className="w-full mt-6"
              disabled={loading}
            >
              {loading ? 'Đang xử lý...' : 'Đặt hàng'}
            </Button>
          </form>
        </div>
        
        <div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-6">Đơn hàng của bạn</h2>
            
            <div className="space-y-4">
              {cartItems.map(item => (
                <div key={item.ma_sp} className="flex justify-between">
                  <span>{item.ten_sp} x {item.quantity}</span>
                  <span>
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.gia_ban * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="border-t mt-4 pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Tổng cộng:</span>
                <span>
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(getCartTotal())}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;