import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

// --- Mock Data to match Figma ---
const mockCourses = [
  {
    id: 1,
    category: "Đang học",
    title: "Toán học THPT - Luyện thi THPTQG 2025",
    teacher: "Thầy Nguyễn Văn An",
    progress: 65,
    lastLesson: "Bài học cuối: Bài 2: Tịnh tiến điểm",
    liveSession: "15/10/2025, 14:00",
    imagePlaceholder: "Mô tả hình ảnh công thức toán", // Placeholder for image content
    docCount: 3,
  },
  {
    id: 2,
    category: "Đang học",
    title: "Lập trình Python từ cơ bản đến nâng cao",
    teacher: "Cô Trần Thị Bình",
    progress: 30,
    lastLesson: "Bài học cuối: Variables and Data Types",
    liveSession: null, // No live session for this course
    imagePlaceholder: "Mô tả hình ảnh code ma trận",
    docCount: 2,
  },
  {
    id: 3,
    category: "Hoàn thành",
    title: "Thiết kế UI/UX với Figma",
    teacher: "Chị Lê Thị Mai",
    progress: 100,
    lastLesson: "Bài học cuối: Portfolio Review",
    liveSession: null,
    imagePlaceholder: "Mô tả hình ảnh giao diện Figma",
    docCount: 5,
  },
];

// --- Course Card Component ---
function CourseCard({ course, navigate }) {
  const progressColor = course.progress === 100 ? 'bg-green-600' : 'bg-blue-600';
  const progressText = course.progress === 100 ? 'Hoàn thành' : `${course.progress}%`;

  return (
    <div className="bg-white rounded-2xl shadow-lg transition duration-200 overflow-hidden">
      <div className="flex">
        {/* Left Side: Image/Content Area (Placeholder) */}
        <div 
          className="w-2/5 h-auto bg-gray-200 flex-shrink-0"
          style={{ backgroundImage: `url(${course.imagePlaceholder})`, backgroundSize: 'cover' }}
        >
          {/* Placeholder for Math image/Content based on the Figma */}
          <div className="h-full w-full flex items-center justify-center text-gray-700 p-4 text-xs font-medium">
            {/* We can't display the exact image, so we keep the area structured */}
          </div>
        </div>

        {/* Right Side: Details and Actions */}
        <div className="w-full p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 line-clamp-2">{course.title}</h2>
            <p className="text-sm text-gray-500 mb-4">{course.teacher}</p>

            {/* Progress Bar */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-sm font-medium text-gray-700 flex-shrink-0">Tiến độ học tập</span>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`${progressColor} h-2 rounded-full transition-all duration-500`}
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-700 flex-shrink-0 w-10 text-right">{progressText}</span>
            </div>

            {/* Last Lesson */}
            <p className="text-sm font-medium text-gray-700 mb-3">{course.lastLesson}</p>

            {/* Action Buttons */}
            <div className="flex space-x-3 mb-4">
              <button
                onClick={() => navigate(`/course/${course.id}/continue`)}
                className="flex items-center px-4 py-2 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                Tiếp tục học
              </button>
              <button
                className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor"><path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" /></svg>
                Tải tài liệu ({course.docCount})
              </button>
              <button
                className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                Hỏi giảng viên
              </button>
            </div>
          </div>

          {/* Live Session Info (Conditional) */}
          {course.liveSession && (
            <div className="p-3 bg-gray-100 rounded-xl flex items-center justify-between text-sm font-medium mt-auto">
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" /></svg>
                Buổi học trực tiếp theo: {course.liveSession}
              </div>
              <button className="text-blue-600 hover:text-blue-800 transition">Xem lịch</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- Main Page Component ---
export default function MyCoursesPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Tất cả');

  // Filter courses based on active tab
  const filteredCourses = mockCourses.filter(course => {
    if (activeTab === 'Tất cả') return true;
    return course.category === activeTab;
  });

  return (
    <div className="bg-gray-50 min-h-screen pt-24">
      <Navbar />

      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Khóa học của tôi</h1>

        {/* Tab Navigation */}
        <div className="flex space-x-4 mb-8">
          {['Tất cả', 'Đang học', 'Hoàn thành'].map(tab => {
            // Calculate count for "Tất cả" and "Đang học" tabs
            let count = 0;
            if (tab === 'Tất cả') {
                count = mockCourses.length;
            } else if (tab === 'Đang học') {
                count = mockCourses.filter(c => c.category === 'Đang học').length;
            }

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-lg font-semibold transition-colors duration-200 flex items-center gap-1 ${
                  activeTab === tab
                    ? 'bg-black text-white' // Active tab uses solid black background
                    : 'text-gray-600 hover:text-black hover:bg-gray-200' // Inactive tab
                }`}
              >
                {tab}
                {(tab === 'Tất cả' || tab === 'Đang học') && (
                    <span className={`px-2 py-0.5 text-xs rounded-full font-normal ${activeTab === tab ? 'bg-white text-black' : 'bg-gray-300 text-gray-700'}`}>
                        {count}
                    </span>
                )}
              </button>
            );
          })}
        </div>
        
        {/* Course List */}
        <div className="space-y-6">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} navigate={navigate} />
            ))
          ) : (
            <div className="text-center p-10 bg-white rounded-xl text-gray-500">
              Không có khóa học nào trong mục "{activeTab}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
}