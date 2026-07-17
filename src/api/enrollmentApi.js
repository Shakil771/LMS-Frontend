import axiosInstance from './axiosInstance';

export const enrollmentApi = {
  getMyCourses: (params) => axiosInstance.get('/enrollments/my-courses', { params }).then((res) => res.data),
  getByCourse: (courseId) => axiosInstance.get(`/enrollments/${courseId}`).then((res) => res.data),
  getContinueWatching: (courseId) =>
    axiosInstance.get(`/enrollments/${courseId}/continue-watching`).then((res) => res.data),
  updateProgress: (courseId, data) =>
    axiosInstance.patch(`/enrollments/${courseId}/progress`, data).then((res) => res.data),
  completeLesson: (courseId, lessonId) =>
    axiosInstance.patch(`/enrollments/${courseId}/complete-lesson`, { lessonId }).then((res) => res.data),
};
