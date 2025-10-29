import React from "react";

export default function FilterSidebar({
  categories,
  selected,
  onChange,
  priceRange,
  onPriceChange,
}) {
  return (
    <aside className="w-64 flex-shrink-0 p-5 border-r bg-white">
      <h3 className="font-semibold text-lg mb-4">Bộ lọc</h3>

      {/* Danh mục */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Danh mục</h4>
        {categories.map((cat) => (
          <label key={cat} className="block text-sm mb-1">
            <input
              type="checkbox"
              className="mr-2 accent-indigo-600"
              checked={selected.includes(cat)}
              onChange={() => onChange(cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      {/* Cấp độ */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Cấp độ</h4>
        {["THPT", "Đại học", "Cơ bản", "Trung cấp", "Nâng cao"].map((level) => (
          <label key={level} className="block text-sm mb-1">
            <input type="checkbox" className="mr-2 accent-indigo-600" />
            {level}
          </label>
        ))}
      </div>

      {/* Định dạng */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Định dạng</h4>
        {["Video", "PDF", "Trực tiếp"].map((type) => (
          <label key={type} className="block text-sm mb-1">
            <input type="checkbox" className="mr-2 accent-indigo-600" />
            {type}
          </label>
        ))}
      </div>

      {/* Giá */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Giá</h4>
        {["Miễn phí", "Có phí"].map((type) => (
          <label key={type} className="block text-sm mb-1">
            <input type="checkbox" className="mr-2 accent-indigo-600" />
            {type}
          </label>
        ))}
        <div className="mt-3">
          <p className="text-sm font-medium mb-1">Khoảng giá (nghìn đồng)</p>
          <input
            type="range"
            min="0"
            max="2000000"
            value={priceRange}
            onChange={(e) => onPriceChange(e.target.value)}
            className="w-full accent-indigo-600"
          />
          <div className="flex justify-between text-xs mt-1 text-gray-600">
            <span>0đ</span>
            <span>2,000,000đ</span>
          </div>
        </div>
      </div>

      {/* Đánh giá */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Đánh giá</h4>
        {["4.5⭐ trở lên", "4⭐ trở lên", "3.5⭐ trở lên", "3⭐ trở lên"].map((rating) => (
          <label key={rating} className="block text-sm mb-1">
            <input type="checkbox" className="mr-2 accent-indigo-600" />
            {rating}
          </label>
        ))}
      </div>
    </aside>

  );


}
