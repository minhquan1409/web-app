import React from 'react';

export default function SubmitAssignmentModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic xử lý gửi bài tập ở đây (ví dụ: API call)
    console.log("Bài tập đã được gửi!");
    onClose(); // Đóng modal sau khi submit
  };

  return (
    // Modal Overlay
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      
      {/* Modal Content */}
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b flex-shrink-0">
          <h2 className="text-xl font-bold">Gửi bài tập mới</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-900 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Modal Body (Thêm overflow-y-auto và flex-grow để cho phép cuộn) */}
        <form onSubmit={handleSubmit} id="assignment-form" className="p-6 space-y-4 overflow-y-auto flex-grow">
            
            <p className="text-sm text-gray-500 mb-4">
                Điền thông tin bài tập cần được giúp đỡ. Mentor sẽ phản hồi lại trong vòng 24 giờ.
            </p>

            {/* Tiêu đề */}
            <div>
                <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-1">Tiêu đề</label>
                <input
                    type="text"
                    id="title"
                    placeholder="VD: Bài tập tích phân - Chương 3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500"
                    required
                />
            </div>

            {/* Mô tả chi tiết */}
            <div>
                <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">Mô tả chi tiết</label>
                <textarea
                    id="description"
                    rows="4"
                    placeholder="Mô tả vấn đề bạn gặp phải và những gì bạn cần giúp đỡ..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500"
                    required
                ></textarea>
            </div>

            {/* Deadline */}
            <div>
                <label htmlFor="deadline" className="block text-sm font-semibold text-gray-700 mb-1">Deadline (tùy chọn)</label>
                <input
                    type="text" 
                    id="deadline"
                    placeholder="dd/mm/yyyy, --:--"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500"
                />
            </div>

            {/* File đính kèm */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">File đính kèm</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.884-7.962 4 4 0 016.928-1.554L15 10a4 4 0 01-1.171 7.962m-1.414-7.586a1 1 0 011.414 0L17 12m-6-6l-2-2m2 2l2 2" /></svg>
                    <p className="mt-2 text-sm font-medium text-gray-700">Kéo thả file vào đây hoặc click để chọn</p>
                    <p className="text-xs text-gray-500 mt-1">Hỗ trợ: PDF, PNG, JPG, DOC (tối đa 10MB)</p>
                </div>
                <input type="file" className="hidden" multiple />
            </div>

            {/* Chi phí dịch vụ */}
            <div className="bg-gray-100 p-4 rounded-xl">
                <p className="text-sm font-semibold text-gray-700 mb-1">Chi phí dịch vụ</p>
                <div className="flex justify-between items-center">
                    <span className="text-gray-900">Giải bài tập cơ bản</span>
                    <span className="text-xl font-bold text-gray-900">50,000đ</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                    * Chi phí có thể thay đổi tùy thuộc độ phức tạp. Bạn sẽ được thông báo trước khi xử lý.
                </p>
            </div>
        </form>

        {/* Modal Footer (Sử dụng flex-shrink-0 để đảm bảo footer luôn hiển thị) */}
        <div className="flex justify-end p-6 space-x-3 border-t flex-shrink-0">
            <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition"
            >
                Hủy
            </button>
            <button
                type="submit" 
                form="assignment-form" // Liên kết với form
                className="px-6 py-2 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition"
            >
                Gửi & Thanh toán
            </button>
        </div>

      </div>
    </div>
  );
}