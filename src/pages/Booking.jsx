import { useState, useMemo } from "react";
import Navbar from "../components/Navbar"; // Đảm bảo Navbar component tồn tại

// --- Mock Data ---

// Helper function để tạo grid ngày cho Calendar
const getCalendarDays = (year, month) => {
  const date = new Date(year, month, 1);
  const startDay = date.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];
  const daysBeforeStart = startDay;
  const prevMonthDays = new Date(year, month, 0).getDate();
  
  // Filler days từ tháng trước
  for (let i = daysBeforeStart - 1; i >= 0; i--) {
    days.push({ day: prevMonthDays - i, currentMonth: false });
  }
  // Days của tháng hiện tại
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ day: i, currentMonth: true });
  }
  // Filler days cho tháng sau
  const remainingSlots = days.length % 7;
  const fillerDaysCount = remainingSlots === 0 ? 0 : 7 - remainingSlots;
  for (let i = 1; i <= fillerDaysCount; i++) {
    days.push({ day: i, currentMonth: false });
  }
  return days;
};

// Data Mentor
const mentors = [
  {
    id: 'an',
    name: 'Thầy Nguyễn Văn An',
    rate: '150,000đ/giờ',
    description: 'Giảng viên với 10 năm kinh nghiệm giảng dạy THPT, chuyên luyện thi THPTQG.',
    tags: ['Toán học', 'Vật lý'],
    rating: 4.9,
    reviews: 245,
    responseTime: '2 giờ',
    availability: ['09:00', '10:00', '13:00', '14:00', '15:00', '16:00'],
  },
  {
    id: 'binh',
    name: 'Cô Trần Thị Bình',
    rate: '200,000đ/giờ',
    description: 'Senior Developer, chuyên gia Python và Machine Learning.',
    tags: ['Lập trình', 'Data Science'],
    rating: 4.7,
    reviews: 567,
    responseTime: '1 giờ',
    availability: ['08:00', '09:00', '11:00', '12:00', '17:00', '18:00'],
  },
];

// Data Booking
const bookings = [
    {
        mentorId: 'an',
        date: '2025-10-15',
        time: '14:00',
        status: 'upcoming' // Sắp diễn ra
    },
    {
        mentorId: 'binh',
        date: '2025-10-12',
        time: '10:00',
        status: 'completed' // Đã hoàn thành
    }
];

// --- Booking Card Component cho 'Lịch đã đặt' Tab ---

function BookingCard({ booking, mentor }) {
    const isUpcoming = booking.status === 'upcoming';
    const isCompleted = booking.status === 'completed';

    const formatDate = (dateString) => {
        const [year, month, day] = dateString.split('-');
        return `${year}-${month}-${day}`; 
    };

    return (
        <div className="bg-white rounded-2xl shadow-md p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
                {/* Mentor Avatar */}
                <div className="w-16 h-16 bg-gray-200 rounded-full flex-shrink-0"></div>
                
                <div>
                    <h2 className="font-semibold text-lg">{mentor.name}</h2>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                        <span className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" /></svg>
                            {formatDate(booking.date)}
                        </span>
                        <span className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l3 3a1 1 0 001.414-1.414L10 10.586V6z" clipRule="evenodd" /></svg>
                            {booking.time}
                        </span>
                        <span className={`px-3 py-1 text-xs rounded-lg font-medium ${isUpcoming ? 'bg-black text-white' : 'bg-green-100 text-green-700'}`}>
                            {isUpcoming ? 'Sắp diễn ra' : 'Đã hoàn thành'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
                {isUpcoming && (
                    <>
                        <button className="px-4 py-2 bg-black text-white rounded-xl text-sm font-medium flex items-center gap-1 hover:bg-gray-800 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v2a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.5 4a.5.5 0 00-.5.5v11a.5.5 0 00.5.5h2a.5.5 0 00.5-.5v-11a.5.5 0 00-.5-.5h-2z" /></svg>
                            Tham gia
                        </button>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-100 transition">Đổi lịch</button>
                        <button className="px-4 py-2 bg-red-100 text-red-600 rounded-xl text-sm font-medium hover:bg-red-200 transition">Hủy</button>
                    </>
                )}
                {isCompleted && (
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-100 transition">Đánh giá</button>
                )}
            </div>
        </div>
    );
}

// --- Main Page Component ---

export default function BookingPage() {
  const today = useMemo(() => new Date(), []);
  const [currentDate, setCurrentDate] = useState(today);
  const figmaDate = useMemo(() => new Date(2025, 9, 29), []); 
  const [selectedDate, setSelectedDate] = useState(figmaDate.toDateString()); 
  const [selectedTime, setSelectedTime] = useState("");
  const [success, setSuccess] = useState(false);
  const [selectedMentorId, setSelectedMentorId] = useState(mentors[0].id);
  const [isMonthChanging, setIsMonthChanging] = useState(false);
  
  const [activeTab, setActiveTab] = useState('findMentor'); 

  const selectedMentor = useMemo(() => mentors.find(m => m.id === selectedMentorId), [selectedMentorId]);

  // --- Calendar Logic ---
  const handleBooking = (e) => {
    e.preventDefault();
    if (selectedDate && selectedTime && selectedMentor) {
      setSuccess(true);
    }
  };

  const handleMonthChange = (direction) => {
    setIsMonthChanging(true);
    setTimeout(() => {
      setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + direction, 1));
      setIsMonthChanging(false);
    }, 200);
  };

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const calendarDays = useMemo(() => getCalendarDays(currentYear, currentMonth), [currentYear, currentMonth]);
  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long'});
  const isSelected = (day, month) => {
    if (month !== currentMonth) return false;
    return new Date(currentYear, currentMonth, day).toDateString() === selectedDate;
  };
  const isDisabled = (day, month) => {
    const compareDate = new Date(currentYear, month, day);
    if (month !== currentMonth) return true;
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    compareDate.setHours(0, 0, 0, 0);
    return compareDate < todayStart;
  };
  // --- End Calendar Logic ---


  return (
    <div className="bg-gray-50 min-h-screen pt-24">
      <Navbar /> 
      <div className="max-w-5xl mx-auto p-6">
        
        {/* PAGE TITLE */}
        <h1 className="text-2xl font-bold mb-6">Đặt lịch Mentor</h1>

        {/* TAB BAR */}
        <div className="flex border-b border-gray-300 mb-6">
          <button
            onClick={() => setActiveTab('findMentor')}
            className={`px-4 py-2 text-lg font-semibold transition-colors duration-150 ${
              activeTab === 'findMentor'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Tìm Mentor
          </button>
          <button
            onClick={() => setActiveTab('myBookings')}
            className={`px-4 py-2 text-lg font-semibold transition-colors duration-150 relative ${
              activeTab === 'myBookings'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Lịch đã đặt
            <span className="ml-1 px-2 py-0.5 text-xs bg-black text-white rounded-full font-normal">
                {bookings.length}
            </span>
          </button>
        </div>

        {/* Content Grid */}
        {/* Grid này sẽ điều chỉnh 2 cột hoặc 3 cột tùy thuộc vào tab đang hoạt động */}
        <div className={`grid gap-6 ${activeTab === 'findMentor' ? 'grid-cols-3' : 'grid-cols-1'}`}>
          
          {/* Main Content (Mentor List / Bookings List) */}
          <div className={`${activeTab === 'findMentor' ? 'col-span-2' : 'col-span-1'} space-y-4`}>
            
            {activeTab === 'findMentor' ? (
              // --- Mentor List Content (Tìm Mentor Tab) ---
              mentors.map((mentor) => (
                <div
                  key={mentor.id}
                  onClick={() => {
                    setSelectedMentorId(mentor.id);
                    setSuccess(false);
                  }}
                  className={`bg-white rounded-2xl shadow p-5 flex items-center justify-between cursor-pointer hover:shadow-lg transition border-2 ${selectedMentorId === mentor.id ? 'border-blue-600' : 'border-transparent'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex-shrink-0"></div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-semibold text-lg">{mentor.name}</h2>
                        <span className="text-sm text-yellow-500 flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.636-.921 1.936 0l1.246 3.824a1 1 0 00.95.691h4.025c.969 0 1.371 1.24.588 1.81l-3.25 2.36a1 1 0 00-.364 1.118l1.246 3.824c.3.921-.755 1.688-1.543 1.118l-3.25-2.36a1 1 0 00-1.176 0l-3.25 2.36c-.788.57-1.843-.197-1.543-1.118l1.246-3.824a1 1 0 00-.364-1.118l-3.25-2.36c-.783-.57-.381-1.81.588-1.81h4.025a1 1 0 00.95-.691l1.246-3.824z" /></svg>
                          {mentor.rating} ({mentor.reviews})
                        </span>
                        <span className="text-sm text-gray-500 ml-4">Phản hồi: {mentor.responseTime}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5">{mentor.description}</p>
                      <div className="flex gap-2 mt-2 text-xs text-gray-600">
                        {mentor.tags.map(tag => (
                          <span key={tag} className="px-3 py-1 bg-gray-100 rounded-lg font-medium">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right font-bold text-lg text-blue-600 flex-shrink-0">{mentor.rate}</div>
                </div>
              ))
            ) : (
              // --- Bookings List Content (Lịch đã đặt Tab) ---
              bookings.map((booking) => {
                  const mentor = mentors.find(m => m.id === booking.mentorId);
                  if (!mentor) return null;
                  return <BookingCard key={booking.date + booking.time} booking={booking} mentor={mentor} />;
              })
            )}
          </div>

          {/* Booking Panel (col-span-1) */}
          {activeTab === 'findMentor' && (
            <div className="col-span-1 bg-white rounded-2xl shadow p-6 min-h-[500px] border">
              
              {selectedMentor ? (
                <>
                  {/* Selected Mentor Display (small version) */}
                  <h2 className="text-sm font-medium mb-3">Chọn ngày & giờ</h2>
                  <div className="flex items-center gap-3 mb-6 border-b pb-4">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
                    <div>
                      <p className="font-semibold text-base">{selectedMentor.name}</p>
                      <p className="text-sm text-gray-500">{selectedMentor.rate}</p>
                    </div>
                  </div>

                  {/* Calendar Picker */}
                  <div className="mb-6">
                    {/* Month Navigation */}
                    <div className="flex items-center justify-between mb-4">
                      <button
                        onClick={() => handleMonthChange(-1)}
                        className="text-gray-600 hover:bg-gray-100 p-2 rounded-full transition"
                        aria-label="Previous Month"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      </button>
                      <div className={`text-base font-semibold transition-opacity duration-200 ${isMonthChanging ? 'opacity-0' : 'opacity-100'}`}>
                        {monthName} {currentYear}
                      </div>
                      <button
                        onClick={() => handleMonthChange(1)}
                        className="text-gray-600 hover:bg-gray-100 p-2 rounded-full transition"
                        aria-label="Next Month"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                      </button>
                    </div>

                    {/* Days of the Week (Su Mo Tu We Th Fr Sa) */}
                    <div className="grid grid-cols-7 text-xs font-semibold text-center text-gray-500 mb-2">
                      <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                    </div>

                    {/* Calendar Dates Grid */}
                    <div className={`grid grid-cols-7 gap-1 text-sm text-center transition-opacity duration-200 ${isMonthChanging ? 'opacity-0' : 'opacity-100'}`}>
                      {calendarDays.map((dayObj, index) => {
                        const isPast = isDisabled(dayObj.day, currentMonth);
                        const isCurrent = dayObj.currentMonth;
                        const dateToSelect = new Date(currentYear, currentMonth, dayObj.day).toDateString();
                        const active = isSelected(dayObj.day, dayObj.currentMonth);

                        return (
                          <button
                            key={index}
                            onClick={() => {
                              if (isCurrent && !isPast) {
                                setSelectedDate(dateToSelect);
                                setSelectedTime('');
                              }
                            }}
                            disabled={!isCurrent || isPast}
                            className={`w-full h-9 flex items-center justify-center rounded-full transition-all duration-150 ease-in-out font-medium
                              ${!isCurrent ? 'text-gray-300 pointer-events-none' : ''}
                              ${isPast && isCurrent ? 'text-gray-400 cursor-not-allowed' : ''}
                              ${isCurrent && !isPast && !active ? 'text-gray-800 hover:bg-gray-100' : ''}
                              ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50' : ''}
                            `}
                          >
                            {dayObj.day}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div className="mb-4">
                    <h3 className="text-base font-semibold mb-3">Khung giờ khả dụng:</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedMentor.availability.map((time) => {
                        const isActive = selectedTime === time;
                        return (
                          <button
                            key={time}
                            onClick={() => {
                              setSelectedTime(time);
                              setSuccess(false);
                            }}
                            className={`py-2 px-4 border rounded-xl font-medium text-sm transition-colors duration-150
                              ${isActive ? 'bg-blue-600 text-white border-blue-600' : 'text-gray-700 hover:bg-blue-50 hover:border-blue-300'}
                            `}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Booking Success Message & Submit */}
                  {success && (
                    <div className="p-3 mb-4 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
                      ✅ Đặt lịch thành công!
                    </div>
                  )}
                  <form onSubmit={handleBooking}>
                    <button
                      type="submit"
                      disabled={!selectedDate || !selectedTime}
                      className={`w-full py-2.5 rounded-xl font-medium text-sm transition-colors duration-200 
                        ${selectedDate && selectedTime ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/30' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}
                      `}
                    >
                      Đặt lịch
                    </button>
                  </form>
                </>
              ) : (
                  // Hiển thị thông báo khi chưa chọn mentor
                  <h1 className="text-xl font-semibold mb-4 text-center mt-20 text-gray-600">
                      Chọn một mentor để xem lịch khả dụng
                  </h1>
              )}
            </div>
          )}
          {/* Khi activeTab là 'myBookings', cột này không được render */}

        </div>
      </div>
    </div>
  );
}