import React from 'react';
import { useAuth } from '../../Contexts/AuthContext';
import { Navigate } from 'react-router-dom';

const Admin = () => {
  const { user } = useAuth();

  // Chỉ cho phép admin truy cập
  if (!user || user.vai_tro !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">Trang quản trị</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-4">Quản lý sản phẩm</h2>
          <p className="text-gray-600 mb-4">Thêm, sửa, xóa sản phẩm</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Quản lý
          </button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-4">Quản lý đơn hàng</h2>
          <p className="text-gray-600 mb-4">Xem và xử lý đơn hàng</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Quản lý
          </button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-4">Quản lý người dùng</h2>
          <p className="text-gray-600 mb-4">Quản lý tài khoản người dùng</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Quản lý
          </button>
        </div>
      </div>
    </div>
  );
};

export default Admin;