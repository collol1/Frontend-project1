import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';

const CartSummary = () => {
  const { cartItems, getCartTotal } = useCart();

  if (cartItems.length === 0) {
    return null;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Tóm tắt giỏ hàng</h3>
      
      <div className="space-y-2">
        {cartItems.map(item => (
          <div key={item.ma_sp} className="flex justify-between">
            <span className="text-gray-600">{item.ten_sp} x {item.quantity}</span>
            <span className="font-medium">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.gia_ban * item.quantity)}
            </span>
          </div>
        ))}
      </div>
      
      <div className="border-t mt-4 pt-4">
        <div className="flex justify-between text-lg font-bold">
          <span>Tổng cộng:</span>
          <span>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(getCartTotal())}</span>
        </div>
      </div>
      
      <Link
        to="/checkout"
        className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg mt-6 hover:bg-blue-700 transition-colors"
      >
        Tiến hành thanh toán
      </Link>
    </div>
  );
};

export default CartSummary;