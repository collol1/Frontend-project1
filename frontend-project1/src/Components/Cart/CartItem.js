import React from 'react';
import { useCart } from '../../contexts/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQuantity) => {
    updateQuantity(item.ma_sp, newQuantity);
  };

  const handleRemove = () => {
    removeFromCart(item.ma_sp);
  };

  return (
    <div className="flex items-center py-4 border-b">
      <div className="flex-shrink-0 w-20 h-20">
        <img
          src={item.hinh_anh || '/images/placeholder-product.jpg'}
          alt={item.ten_sp}
          className="w-full h-full object-cover rounded"
        />
      </div>
      
      <div className="ml-4 flex-grow">
        <h3 className="font-medium text-gray-800">{item.ten_sp}</h3>
        <p className="text-gray-600 mt-1">
          {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.gia_ban)}
        </p>
      </div>
      
      <div className="ml-4 flex items-center">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-l-md"
          aria-label="Giảm số lượng"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
        
        <span className="w-10 h-8 flex items-center justify-center bg-gray-50 border-t border-b">
          {item.quantity}
        </span>
        
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-r-md"
          aria-label="Tăng số lượng"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </div>
      
      <div className="ml-4 text-right">
        <p className="font-semibold">
          {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.gia_ban * item.quantity)}
        </p>
        
        <button
          onClick={handleRemove}
          className="mt-1 text-red-500 hover:text-red-700 text-sm"
          aria-label="Xóa sản phẩm"
        >
          Xóa
        </button>
      </div>
    </div>
  );
};

export default CartItem;