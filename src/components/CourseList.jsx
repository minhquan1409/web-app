import { useNavigate } from "react-router-dom";

export default function CourseList({ courses }) {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <div
          key={course.id}
          onClick={() => navigate(`/course/${course.id}`)}
          className="border rounded-lg p-4 shadow hover:shadow-lg transition cursor-pointer"
        >
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-40 object-cover rounded-md mb-3"
          />
          <h3 className="font-semibold text-lg">{course.title}</h3>
          <p className="text-gray-600 text-sm mb-2">{course.category}</p>
          <span className="text-indigo-600 font-medium">{course.price}</span>
        </div>
      ))}
    </div>
  );
}
