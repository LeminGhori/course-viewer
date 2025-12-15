import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CourseList from "./pages/CourseList";
import CourseDetail from "./pages/CourseDetail";
import EnrolledCourses from "./pages/EnrolledCourses";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<CourseList />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="/enrolled" element={<EnrolledCourses />} />
      </Routes>
    </>
  );
}
