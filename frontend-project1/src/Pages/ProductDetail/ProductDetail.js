import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import Loading from '../../Components/Common/Loading';
import { ProductService } from '../../Services/ProductService';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        // Giả lập API call
        setTimeout(() => {
          const products = [
            {
              ma_sp: 1,
              ten_sp: 'Lavi 350ml',
              mo_ta_ngan: 'Nước tinh khiết chai 350ml',
              mo_ta_chi_tiet: 'Nước tinh khiết Lavi đóng chai 350ml, tiện lợi mang theo. Sản phẩm được sản xuất trên dây chuyền hiện đại, đảm bảo an toàn vệ sinh thực phẩm.',
              gia_ban: 4000,
              gia_niem_yet: 5000,
              hinh_anh: '/images/lavi_350ml.jpg',
              so_luong_ton: 100,
              ma_loai: 1
            },
            {
              ma_sp: 2,
              ten_sp: 'Lavi 500ml',
              mo_ta_ngan: 'Nước tinh khiết chai 500ml',
              mo_ta_chi_tiet: 'Nước tinh khiết Lavi đóng chai 500ml, thích hợp cho hoạt động hàng ngày. Sản phẩm được sản xuất trên dây chuyền hiện đại, đảm bảo an toàn vệ sinh thực phẩm.',
              gia_ban: 6000,
              gia_niem_yet: 7000,
              hinh_anh: '/images/lavi_500ml.jpg',
              so_luong_ton: 80,
              ma_loai: 1
            },
            {
              ma_sp: 3,
              ten_sp: 'Lavi 1L',
              mo_ta_ngan: 'Nước tinh khiết chai 1L',
              mo_ta_chi_tiet: 'Nước tinh khiết Lavi đóng chai 1L, tiết kiệm cho gia đình. Sản phẩm được sản xuất trên dây chuyền hiện đại, đảm bảo an toàn vệ sinh thực phẩm.',
              gia_ban: 10000,
              gia_niem_yet: 12000,
              hinh_anh: '/images/lavi_1l.jpg',
              so_luong_ton: 60,
              ma_loai: 1
            },
            {
              ma_sp: 4,
              ten_sp: 'Lavi 20L',
              mo_ta_ngan: 'Bình nước 20L cho văn phòng',
              mo_ta_chi_tiet: 'Bình nước tinh khiết Lavi 20L, phục vụ nhu cầu văn phòng và gia đình. Sản phẩm được sản xuất trên dây chuyền hiện đại, đảm bảo an toàn vệ sinh thực phẩm.',
              gia_ban: 55000,
              gia_niem_yet: 60000,
              hinh_anh: '/images/lavi_20l.jpg',
              so_luong_ton: 200,
              ma_loai: 2
            },
            {
              ma_sp: 5,
              ten_sp: 'Thùng Lavi 24 chai 350ml',
              mo_ta_ngan: 'Thùng nước đóng chai sẵn',
              mo_ta_chi_tiet: 'Thùng 24 chai nước tinh khiết Lavi 350ml, tiện lợi cho sự kiện. Sản phẩm được sản xuất trên dây chuyền hiện đại, đảm bảo an toàn vệ sinh thực phẩm.',
              gia_ban: 100000,
              gia_niem_yet: 120000,
              hinh_anh: '/images/thung_lavi_350ml.jpg',
              so_luong_ton: 150,
              ma_loai: 3
            }
          ];
          
          const foundProduct = products.find(p => p.ma_sp === parseInt(id));
          setProduct(foundProduct);
          setLoading(false);
        }, 500);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return;
    if (product && newQuantity > product.so_luong_ton) return;
    setQuantity(newQuantity);
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      // Có thể thêm thông báo thành công ở đây
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-800">Sản phẩm không tồn tại</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img
            src={product.hinh_anh || '/images/placeholder-product.jpg'}
            alt={product.ten_sp}
            className="w-full rounded-lg shadow-md"
          />
        </div>
        
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.ten_sp}</h1>
          
          <div className="flex items-center mb-4">
            <span className="text-2xl font-bold text-blue-600 mr-4">
              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.gia_ban)}
            </span>
            {product.gia_niem_yet > product.gia_ban && (
              <span className="text-lg text-gray-500 line-through">
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.gia_niem_yet)}
              </span>
            )}
          </div>
          
          <p className="text-gray-600 mb-6">{product.mo_ta_chi_tiet}</p>
          
          <div className="mb-6">
            <span className="text-sm text-gray-600">Số lượng tồn kho: {product.so_luong_ton}</span>
          </div>
          
          <div className="flex items-center mb-6">
            <span className="mr-4 font-medium">Số lượng:</span>
            <div className="flex items-center">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-l-md"
                disabled={quantity <= 1}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              
              <span className="w-12 h-8 flex items-center justify-center bg-gray-50 border-t border-b text-center">
                {quantity}
              </span>
              
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-r-md"
                disabled={quantity >= product.so_luong_ton}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
            </div>
          </div>
          
          <button
            onClick={handleAddToCart}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors mb-4"
            disabled={product.so_luong_ton === 0}
          >
            {product.so_luong_ton === 0 ? 'Hết hàng' : 'Thêm vào giỏ hàng'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;