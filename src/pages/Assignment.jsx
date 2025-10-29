import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import SubmitAssignmentModal from "../components/SubmitAssignment";

// --- Mock Data and Summary Box functions (GIỮ NGUYÊN) ---q
// ... (Code mockAssignments, getSummaryData, AssignmentCard giữ nguyên) ...

// --- Summary Box Data ---
const getSummaryData = (assignments) => {
    const total = assignments.length;
    const pending = assignments.filter(a => a.status === 'Chờ xử lý').length;
    const inProgress = assignments.filter(a => a.status === 'Đang giải').length;
    const completed = assignments.filter(a => a.status === 'Hoàn thành').length;

    return [
        { title: "Tổng số", value: total, icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        )},
        { title: "Chờ xử lý", value: pending, icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        )},
        { title: "Đang giải", value: inProgress, icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 4v-4z" /></svg>
        )},
        { title: "Hoàn thành", value: completed, icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
        )},
    ];
}

// Giả định AssignmentCard đã được định nghĩa và giữ nguyên

// --- Main Page Component ---
export default function AssignmentsPage() {
  const navigate = useNavigate();
  const mockAssignments = [
    {
        id: 1,
        title: "Bài tập tích phân - Chương 3",
        status: "Đang giải",
        description: "Em cần giúp giải 3 bài tập về tích phân từ đề thi thử.",
        createdBy: "10/10/2025",
        deadline: "13/10/2025",
        files: 1,
        mentor: "Thầy Nguyễn Văn An",
        mentorId: "an",
    },
    {
        id: 2,
        title: "Python debugging help",
        status: "Chờ xử lý",
        description: "My code has errors when running loops, need assistance.",
        createdBy: "11/10/2025",
        deadline: null, 
        files: 2,
        mentor: null,
        mentorId: null,
    },
  ]; // Dữ liệu được đưa vào lại đây để đảm bảo tính độc lập
  const summary = getSummaryData(mockAssignments);
  
  // State quản lý Modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen pt-24">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6">
        
        {/* Header (Title and Submit Button) */}
        <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold">Hàng đợi bài tập</h1>
            <button 
                onClick={() => setIsModalOpen(true)} // Mở Modal khi click
                className="flex items-center px-4 py-2 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition shadow-md"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                Gửi bài tập mới
            </button>
        </div>
        
        {/* Summary Boxes */}
        <div className="grid grid-cols-4 gap-6 mb-8">
            {summary.map(item => (
                <div 
                    key={item.title}
                    className="bg-white rounded-2xl shadow p-5 flex items-start justify-between border-t-4 border-gray-100"
                >
                    <div>
                        <p className="text-sm font-medium text-gray-500">{item.title}</p>
                        <span className="text-3xl font-bold text-gray-900">{item.value}</span>
                    </div>
                    <div className="mt-1">
                        {item.icon}
                    </div>
                </div>
            ))}
        </div>

        {/* Assignment List */}
        <div className="space-y-6">
          {mockAssignments.length > 0 ? (
            mockAssignments.map((assignment) => (
              <AssignmentCard key={assignment.id} assignment={assignment} />
            ))
          ) : (
            <div className="text-center p-10 bg-white rounded-xl text-gray-500">
              Bạn không có bài tập nào đang chờ xử lý.
            </div>
          )}
        </div>
      </div>

      {/* Tích hợp Modal */}
      <SubmitAssignmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
// Chèn lại AssignmentCard để code hoàn chỉnh
function AssignmentCard({ assignment }) {
    
    let statusClass = '';
    let statusText = assignment.status;

    if (assignment.status === 'Đang giải') {
        statusClass = 'bg-blue-100 text-blue-700';
    } else if (assignment.status === 'Chờ xử lý') {
        statusClass = 'bg-yellow-100 text-yellow-700';
    }

    return (
        <div className="bg-white rounded-2xl shadow-md p-6">
            
            {/* Title and Status */}
            <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-semibold text-gray-900">{assignment.title}</h2>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${statusClass}`}>
                    {statusText}
                </span>
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-4">{assignment.description}</p>

            {/* Meta Info and Mentor */}
            <div className="flex items-center justify-between text-sm text-gray-500 border-b pb-4 mb-4">
                <div className="flex space-x-6">
                    <span className="flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Tạo: {assignment.createdBy}
                    </span>
                    {assignment.deadline && (
                        <span className="flex items-center gap-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            Deadline: {assignment.deadline}
                        </span>
                    )}
                    <span className="flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13.5" /></svg>
                        {assignment.files} file đính kèm
                    </span>
                </div>
                
                {assignment.mentor && (
                    <div className="flex items-center gap-2">
                        <span className="text-gray-700">Được xử lý bởi:</span>
                        {/* Avatar Placeholder */}
                        <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                        <span className="font-medium text-gray-900">{assignment.mentor}</span>
                    </div>
                )}
            </div>

            {/* Action */}
            <button className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-800 transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 4v-4z" /></svg>
                Xem cuộc trò chuyện
            </button>
        </div>
    );
}