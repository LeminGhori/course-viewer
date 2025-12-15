import { useState, useMemo } from "react";
import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";
import { useDebounce } from "../hooks/useDebounce";

export default function CourseList() {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("");

  const debouncedSearch = useDebounce(search);

  const filteredCourses = useMemo(() => {
    return courses.filter(
      (c) =>
        (c.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          c.instructor.toLowerCase().includes(debouncedSearch.toLowerCase())) &&
        (level ? c.level === level : true)
    );
  }, [debouncedSearch, level]);

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          className="border rounded p-2 w-full"
          placeholder="Search by title or instructor"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border rounded p-2"
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="">All Levels</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
