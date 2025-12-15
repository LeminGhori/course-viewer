import { useDispatch, useSelector } from "react-redux";
import { courses } from "../data/courses";
import { toggleLesson, unEnrollCourse } from "../store/courseSlice";
import ProgressBar from "../components/ProgressBar";
import ConfirmModal from "../components/ConfirmModal";
import { toast } from "sonner";
import { useState, useCallback } from "react";

export default function EnrolledCourses() {
  const dispatch = useDispatch();
  const { enrolled, progress } = useSelector((s) => s.courses);

  const [confirmCourse, setConfirmCourse] = useState(null);

  const enrolledCourses = courses.filter((c) =>
    enrolled.includes(c.id)
  );

  const handleConfirmUnEnroll = useCallback(() => {
    if (!confirmCourse) return;

    dispatch(unEnrollCourse(confirmCourse.id));
    toast.success(`Un-enrolled from ${confirmCourse.title}`);
    setConfirmCourse(null);
  }, [dispatch, confirmCourse]);

  if (!enrolledCourses.length) {
    return (
      <div className="p-6 text-gray-500">
        No enrolled courses.
      </div>
    );
  }

  return (
    <>
      <div className="p-6">
        <h1 className="text-xl font-bold mb-4">
          Enrolled Courses
        </h1>

        {enrolledCourses.map((course) => {
          const completed = progress[course.id] || [];

          return (
            <div
              key={course.id}
              className="border rounded-lg p-4 mb-6 bg-white shadow"
            >
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-semibold text-lg">
                  {course.title}
                </h2>

                <button
                  onClick={() => setConfirmCourse(course)}
                  className="text-red-500 text-sm hover:underline"
                >
                  Un-Enroll
                </button>
              </div>

              <ProgressBar
                completed={completed.length}
                total={course.lessons.length}
              />

              <h3 className="mt-4 font-medium">
                Lessons
              </h3>

              {course.lessons.map((lesson) => (
                <label
                  key={lesson.id}
                  className="flex items-center gap-2 mt-1 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={completed.includes(lesson.id)}
                    onChange={() =>
                      dispatch(
                        toggleLesson({
                          courseId: course.id,
                          lessonId: lesson.id,
                        })
                      )
                    }
                  />
                  <span>{lesson.title}</span>
                </label>
              ))}
            </div>
          );
        })}
      </div>

      <ConfirmModal
        open={!!confirmCourse}
        title="Confirm Un-Enroll"
        message={`Are you sure you want to un-enroll from ${confirmCourse?.title}?`}
        confirmText="Un-Enroll"
        onConfirm={handleConfirmUnEnroll}
        onCancel={() => setConfirmCourse(null)}
      />
    </>
  );
}
