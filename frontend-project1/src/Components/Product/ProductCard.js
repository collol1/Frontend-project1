import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={`/product/${product.ma_sp}`}>
        <div className="relative pb-48 overflow-hidden">
          <img
            src={product.hinh_anh || '/images/placeholder-product.jpg'}
            alt={product.ten_sp}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </Link>
      
      <div className="p-4">
        <Link to={`/product/${product.ma_sp}`}>
          <h3 className="font-semibold text-lg mb-1 hover:text-blue-600 transition-colors">
            {product.ten_sp}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.mo_ta_ngan}
        </p>
        
        <div className="flex items-center justify-between mt-4">
          <span className="text-blue-600 font-bold">
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.gia_ban)}
          </span>
          
          <button
            onClick={handleAddToCart}
            className="bg-blue-100 text-blue-600 hover:bg-blue-200 rounded-full p-2 transition-colors"
            aria-label="Thêm vào giỏ hàng"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;