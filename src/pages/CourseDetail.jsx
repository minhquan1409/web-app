import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { courses } from "../data/courses";

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id.toString() === id);
  const [activeTab, setActiveTab] = useState("overview"); // trạng thái tab

  const mockPricing = {
    originalPrice: "1,200,000₫",
    discountedPrice: "899,000₫",
    discountPercent: "25%",
  };

  if (!course)
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Không tìm thấy khóa học</p>
      </div>
    );

  return (
    <div className="bg-white min-h-screen pt-20">
      <Navbar />
      <div className="w-full mx-auto grid md:grid-cols-3 gap-8 p-8">
        
        {/* Cột bên trái */}
        <div className="md:col-span-2">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-96 object-cover rounded-2xl shadow mb-6"
          />

          <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
            <span className="px-2 py-1 border rounded-full">{course.category}</span>
            <span className="px-2 py-1 border rounded-full">{course.level}</span>
            {course.tag && (
              <span className={`px-2 py-1 rounded-full ${
                course.tag === "Bestseller"
                  ? "bg-orange-100 text-orange-600"
                  : "bg-green-100 text-green-600"
              }`}>
                {course.tag}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
          <p className="text-gray-700 mb-4">Giảng viên: <span className="font-medium">{course.teacher}</span></p>
          <p className="text-gray-700 mb-6">{course.description}</p>

          <div className="flex items-center gap-4 mb-4">
            <span className="text-yellow-500 text-xl">⭐ 4.8</span>
            <span className="text-gray-600">1,250 học viên</span>
            <span className="text-gray-400">24h 30m</span>
          </div>

          {/* Tabs */}
          <div className="border-b mb-6 flex gap-6 text-lg">
            <button
              onClick={() => setActiveTab("overview")}
              className={`pb-2 ${activeTab === "overview" ? "border-b-2 border-black" : "text-gray-500"}`}
            >
              Tổng quan
            </button>
            <button
              onClick={() => setActiveTab("curriculum")}
              className={`pb-2 ${activeTab === "curriculum" ? "border-b-2 border-black" : "text-gray-500"}`}
            >
              Chương trình
            </button>
            <button
              onClick={() => setActiveTab("resources")}
              className={`pb-2 ${activeTab === "resources" ? "border-b-2 border-black" : "text-gray-500"}`}
            >
              Tài liệu
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`pb-2 ${activeTab === "reviews" ? "border-b-2 border-black" : "text-gray-500"}`}
            >
              Đánh giá
            </button>
            <button
              onClick={() => setActiveTab("qa")}
              className={`pb-2 ${activeTab === "qa" ? "border-b-2 border-black" : "text-gray-500"}`}
            >
              Hỏi đáp
            </button>
          </div>

          {/* Nội dung theo tab */}
          {activeTab === "overview" && (
            <div className="p-6 rounded-2xl shadow bg-white mb-10">
              <h2 className="text-2xl font-semibold mb-4">Nội dung khóa học</h2>
              <ul className="space-y-3 text-gray-700 mb-6 list-disc list-inside">
                <li>Học từ cơ bản đến nâng cao với phương pháp dễ hiểu</li>
                <li>Bài tập thực hành sau mỗi bài học</li>
                <li>Đề thi thử và lời giải chi tiết</li>
                <li>Tài liệu PDF có thể tải về học offline</li>
                <li>Hỗ trợ 1-1 từ giảng viên qua chat</li>
              </ul>
            </div>
          )}

          {/* Sau này có thể thêm activeTab === "curriculum" => hiển thị chương trình, ... */}
        </div>

        {/* Cột bên phải: thanh mua hàng */}
        <div className="space-y-4 md:sticky top-20  md:max-w-[400px]">
          <div className="p-6 rounded-2xl shadow bg-white">
            <p className="text-xl text-gray-500 line-through mb-1">
              {mockPricing.originalPrice}
            </p>
            <p className="text-3xl font-bold mb-4">
              {mockPricing.discountedPrice}
            </p>
            <span className="bg-red-700 text-white font-semibold px-2 py-1 rounded text-sm mb-6 inline-block">
              Giảm {mockPricing.discountPercent}
            </span>

            <button 
              onClick={() => navigate("/checkout", { state: { courseId: course.id } })}
              className="w-full py-4 text-lg rounded-lg bg-black text-white hover:bg-gray-800 transition mb-3"
            >
              Mua ngay
            </button>
            <button className="w-full py-4 text-lg rounded-lg border border-gray-300 bg-white text-gray-800 hover:bg-gray-50 transition">
              Thêm vào giỏ
            </button>

            <div className="flex mt-4 gap-2">
              <input
                type="text"
                placeholder="Mã giảm giá"
                className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-black"
              />
              <button className="px-4 py-3 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 font-medium">
                Áp dụng
              </button>
            </div>

            <hr className="my-6"/>

            <h3 className="text-xl font-semibold mb-3">Khóa học bao gồm:</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">▶️</span> 
                24h 30m video
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">⬇️</span> 
                3 tài liệu tải về
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">👤</span> 
                Truy cập trọn đời
              </li>
              <li className="flex items-center gap-2">
                <span className="text-indigo-600">📄</span> 
                Chứng chỉ hoàn thành
              </li>
            </ul>

            <hr className="my-6"/>

            <button className="w-full py-3 text-base rounded-lg border border-gray-300 bg-white text-black hover:bg-gray-100 transition font-medium">
              Đặt lịch tư vấn với giảng viên
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
