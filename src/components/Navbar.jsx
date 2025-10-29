import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-white shadow-md">
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <img src="/logo.svg" alt="logo" className="w-8 h-8" />
        <a
          href="/"
          className="font-inter font-bold text-lg text-black hover:text-blue-600 transition"
        >
          EduPlatform
        </a>
      </div>

      {/* Thanh tìm kiếm */}
      <div className="relative w-1/2">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
          🔍
        </span>
        <input
          type="text"
          placeholder="Tìm khóa học, mentor, chủ đề..."
          className="w-full border rounded-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {/* Icon + Avatar */}
      <div className="flex items-center space-x-6 relative" ref={menuRef}>
        <div className="relative">
          <span className="absolute -top-1 -right-2 bg-black text-white text-xs rounded-full px-1">
            3
          </span>
          💬
        </div>
        <div className="relative">
          <span className="absolute -top-1 -right-2 bg-black text-white text-xs rounded-full px-1">
            5
          </span>
          🔔
        </div>
        <div className="relative">
          <span className="absolute -top-1 -right-2 bg-black text-white text-xs rounded-full px-1">
            2
          </span>
          🛒
        </div>

        {/* Avatar + Dropdown */}
        <div className="relative">
          <img
            src="https://i.pravatar.cc/40"
            className="rounded-full w-8 h-8 cursor-pointer"
            onClick={() => setOpenMenu(!openMenu)}
          />

          {openMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg overflow-hidden border border-gray-100 animate-fadeIn">
              <button
                onClick={() => navigate("/account")}
                className="w-full text-left block px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Tài khoản của tôi
              </button>
              <button
                onClick={() => navigate("/my-courses")}
                className="w-full text-left block px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Khóa học của tôi
              </button>
              <button
                onClick={() => navigate("/Booking")}
                className="w-full text-left block px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Lịch đặt
              </button>
              <button
                onClick={() => navigate("/assignments")}
                className="w-full text-left block px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Bài tập của tôi
              </button>
              <button
                onClick={() => navigate("/settings")}
                className="w-full text-left block px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Cài đặt
              </button>
              <hr />
              <button
                onClick={() => {
                  // thêm logic đăng xuất nếu cần
                  console.log("Đăng xuất");
                }}
                className="w-full text-left block px-4 py-2 text-red-500 hover:bg-gray-100 font-medium"
              >
                Đăng xuất
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
