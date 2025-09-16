import React from 'react';

const ProductFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6">
      <h3 className="font-semibold mb-3">Bộ lọc</h3>
      
      <div className="space-y-3">
        <div>
          <h4 className="font-medium mb-2">Danh mục</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="category"
                value=""
                checked={selectedCategory === ''}
                onChange={() => onCategoryChange('')}
                className="mr-2"
              />
              <span>Tất cả</span>
            </label>
            
            {categories.map(category => (
              <label key={category.ma_loai} className="flex items-center">
                <input
                  type="radio"
                  name="category"
                  value={category.ma_loai}
                  checked={selectedCategory === category.ma_loai.toString()}
                  onChange={() => onCategoryChange(category.ma_loai.toString())}
                  className="mr-2"
                />
                <span>{category.ten_loai}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;