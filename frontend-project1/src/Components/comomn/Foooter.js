import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">LAVI</h3>
            <p className="text-gray-400">Nước tinh khiết chất lượng cao cho sức khỏe gia đình bạn</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Liên kết nhanh</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white">Trang chủ</a></li>
              <li><a href="/products" className="text-gray-400 hover:text-white">Sản phẩm</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-white">Giới thiệu</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white">Liên hệ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Sản phẩm</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">Nước đóng chai</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Bình lớn 20L</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Thùng nước</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Liên hệ</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">Địa chỉ: 123 Đường Lavi, Quận 1, TP.HCM</li>
              <li className="text-gray-400">Điện thoại: (028) 1234 5678</li>
              <li className="text-gray-400">Email: info@lavi.vn</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2023 LAVI. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;