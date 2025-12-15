import { useParams } from "react-router-dom";
import { courses } from "../data/courses";
import ProgressBar from "../components/ProgressBar";
import { useDispatch, useSelector } from "react-redux";
import { enrollCourse, toggleLesson } from "../store/courseSlice";
import { toast } from "sonner";

export default function CourseDetail() {
  const { id } = useParams();
  const courseId = Number(id);
  const course = courses.find((c) => c.id === courseId);

  const dispatch = useDispatch();

  const enrolled = useSelector((s) => s.courses.enrolled);
  const progress = useSelector((s) => s.courses.progress);

  const isEnrolled = enrolled.includes(courseId);
  const completedLessons = progress[courseId] || [];

  if (!course) {
    return <div className="p-6">Course not found.</div>;
  }

  const handleEnroll = () => {
    dispatch(enrollCourse(courseId));
    toast.success(`Enrolled in "${course.title}"`);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
            <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-4">
              <span className="px-3 py-1 bg-gray-100 rounded">
                Level: {course.level}
              </span>
              <span className="px-3 py-1 bg-gray-100 rounded">
                Category: {course.category}
              </span>
              <span className="px-3 py-1 bg-gray-100 rounded">
                Lessons: {course.lessons.length}
              </span>
            </div>
          </div>

          {!isEnrolled && (
            <button
              onClick={handleEnroll}
              className="h-fit px-4 py-2 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700 transition"
            >
              Enroll
            </button>
          )}
        </div>

        <p className="text-gray-700">{course.description}</p>

        <div className="mt-4">
          <ProgressBar
            completed={completedLessons.length}
            total={course.lessons.length}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Lessons</h2>

        <div className="space-y-3">
          {course.lessons.map((lesson) => {
            const isCompleted = completedLessons.includes(lesson.id);

            return (
              <div
                key={lesson.id}
                className="flex items-center justify-between border rounded-lg p-3"
              >
                <div className="flex items-center gap-3 group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={isCompleted}
                      disabled={!isEnrolled}
                      onChange={() =>
                        dispatch(
                          toggleLesson({
                            courseId,
                            lessonId: lesson.id,
                          })
                        )
                      }
                      className="h-4 w-4 cursor-pointer disabled:cursor-not-allowed"
                    />

                    {!isEnrolled && (
                      <div className="absolute left-0 top-6 z-10 hidden group-hover:block whitespace-nowrap bg-black text-white text-xs rounded px-2 py-1">
                        Enroll to mark as completed
                      </div>
                    )}
                  </div>

                  <div>
                    <p
                      className={`font-medium ${
                        isCompleted
                          ? "line-through text-gray-400"
                          : ""
                      }`}
                    >
                      {lesson.title}
                    </p>

                    <div className="flex gap-3 text-xs text-blue-600 mt-1">
                      {lesson.video && (
                        <a
                          href={lesson.video}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline"
                        >
                          Video
                        </a>
                      )}
                      {lesson.pdf && (
                        <a
                          href={lesson.pdf}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline"
                        >
                          PDF
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {isCompleted && (
                  <span className="text-xs text-green-600 font-semibold">
                    Completed
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {!isEnrolled && (
          <p className="mt-4 text-sm text-gray-400 italic">
            * Enroll in this course to track lesson progress.
          </p>
        )}
      </div>
    </div>
  );
}
