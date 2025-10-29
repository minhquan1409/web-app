import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CourseDetail from "./pages/CourseDetail";
import Checkout from "./pages/Checkout";
import BookingPage from "./pages/Booking"; // ✅ import booking page
import MyCoursesPage from "./pages/Mycourses";
import AssignmentsPage from "./pages/Assignment";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/booking" element={<BookingPage />} /> 
        <Route path="/my-courses" element={<MyCoursesPage />} />
        <Route path="/assignments" element={<AssignmentsPage />} />
      </Routes>xq
    </Router>
  );
}
