import React, { useState, useEffect } from 'react';
import ProductList from '../../Components/Product/ProductList';
import ProductFilter from '../../Components/Product/ProductFilter';
import Loading from '../../Components/Common/Loading';  
import { ProductService } from '../../Services/ProductService';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortOption, setSortOption] = useState('name_asc');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Giả lập API call
        setTimeout(() => {
          const productsData = [
            {
              ma_sp: 1,
              ten_sp: 'Lavi 350ml',
              mo_ta_ngan: 'Nước tinh khiết chai 350ml',
              gia_ban: 4000,
              hinh_anh: '/images/lavi_350ml.jpg',
              so_luong_ton: 100,
              ma_loai: 1
            },
            {
              ma_sp: 2,
              ten_sp: 'Lavi 500ml',
              mo_ta_ngan: 'Nước tinh khiết chai 500ml',
              gia_ban: 6000,
              hinh_anh: '/images/lavi_500ml.jpg',
              so_luong_ton: 80,
              ma_loai: 1
            },
            {
              ma_sp: 3,
              ten_sp: 'Lavi 1L',
              mo_ta_ngan: 'Nước tinh khiết chai 1L',
              gia_ban: 10000,
              hinh_anh: '/images/lavi_1l.jpg',
              so_luong_ton: 60,
              ma_loai: 1
            },
            {
              ma_sp: 4,
              ten_sp: 'Lavi 20L',
              mo_ta_ngan: 'Bình nước 20L cho văn phòng',
              gia_ban: 55000,
              hinh_anh: '/images/lavi_20l.jpg',
              so_luong_ton: 200,
              ma_loai: 2
            },
            {
              ma_sp: 5,
              ten_sp: 'Thùng Lavi 24 chai 350ml',
              mo_ta_ngan: 'Thùng nước đóng chai sẵn',
              gia_ban: 100000,
              hinh_anh: '/images/thung_lavi_350ml.jpg',
              so_luong_ton: 150,
              ma_loai: 3
            }
          ];
          
          const categoriesData = [
            { ma_loai: 1, ten_loai: 'Chai nhựa' },
            { ma_loai: 2, ten_loai: 'Bình lớn' },
            { ma_loai: 3, ten_loai: 'Thùng' }
          ];
          
          setProducts(productsData);
          setFilteredProducts(productsData);
          setCategories(categoriesData);
          setLoading(false);
        }, 500);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    let result = products;

    // Lọc theo danh mục
    if (selectedCategory) {
      result = result.filter(product => product.ma_loai === parseInt(selectedCategory));
    }

    // Sắp xếp
    switch (sortOption) {
      case 'name_asc':
        result = result.sort((a, b) => a.ten_sp.localeCompare(b.ten_sp));
        break;
      case 'name_desc':
        result = result.sort((a, b) => b.ten_sp.localeCompare(a.ten_sp));
        break;
      case 'price_asc':
        result = result.sort((a, b) => a.gia_ban - b.gia_ban);
        break;
      case 'price_desc':
        result = result.sort((a, b) => b.gia_ban - a.gia_ban);
        break;
      default:
        break;
    }

    setFilteredProducts([...result]);
  }, [selectedCategory, sortOption, products]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSortChange = (sort) => {
    setSortOption(sort);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Tất cả sản phẩm</h1>
      
      <ProductFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        sortOption={sortOption}
        onSortChange={handleSortChange}
      />
      
      <ProductList products={filteredProducts} />
    </div>
  );
};

export default Products;