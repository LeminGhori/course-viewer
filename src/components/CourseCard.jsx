import { Link } from "react-router-dom";
import { memo, useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { enrollCourse } from "../store/courseSlice";
import { toast } from "sonner";
import ConfirmModal from "./ConfirmModal";

function CourseCard({ course }) {
  const dispatch = useDispatch();
  const enrolled = useSelector((s) => s.courses.enrolled);
  const isEnrolled = enrolled.includes(course.id);

  const [openConfirm, setOpenConfirm] = useState(false);

  const confirmEnroll = useCallback(() => {
    dispatch(enrollCourse(course.id));
    toast.success(`Enrolled in ${course.title}`);
    setOpenConfirm(false);
  }, [dispatch, course.id, course.title]);

  return (
    <>
      <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4">
        <iframe
          className="w-full h-40 rounded mb-3"
          src={course.preview}
          title={course.title}
        />

        <h2 className="font-semibold text-lg">{course.title}</h2>
        <p className="text-sm text-gray-500">{course.instructor}</p>
        <p className="text-xs text-gray-400">
          {course.level} · {course.category}
        </p>

        {!isEnrolled ? (
          <button
            onClick={() => setOpenConfirm(true)}
            className="mt-3 text-green-600 text-sm font-medium hover:underline"
          >
            Enroll
          </button>
        ) : (
          <span className="mt-3 inline-block text-xs text-green-600 font-semibold">
            ✓ Enrolled
          </span>
        )}

        <Link
          to={`/course/${course.id}`}
          className="block text-blue-600 text-sm mt-1"
        >
          View Details →
        </Link>
      </div>

      <ConfirmModal
        open={openConfirm}
        title="Confirm Enrollment"
        message={`Do you want to enroll in ${course.title}?`}
        confirmText="Enroll"
        onConfirm={confirmEnroll}
        onCancel={() => setOpenConfirm(false)}
      />
    </>
  );
}

export default memo(CourseCard);
