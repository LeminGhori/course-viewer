import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  enrolled: [],
  progress: {}
};

const courseSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    enrollCourse(state, action) {
      if (!state.enrolled.includes(action.payload)) {
        state.enrolled.push(action.payload);
      }
    },

    unEnrollCourse(state, action) {
      state.enrolled = state.enrolled.filter(id => id !== action.payload);
      delete state.progress[action.payload];
    },

    toggleLesson(state, action) {
      const { courseId, lessonId } = action.payload;
      state.progress[courseId] ??= [];

      const lessons = state.progress[courseId];
      lessons.includes(lessonId)
        ? state.progress[courseId] = lessons.filter(id => id !== lessonId)
        : lessons.push(lessonId);
    }
  }
});

export const { enrollCourse, unEnrollCourse, toggleLesson } = courseSlice.actions;
export default courseSlice.reducer;
