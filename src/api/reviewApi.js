import axiosInstance from './axiosInstance';

export const reviewApi = {
  getByCourse: (courseId, params) => axiosInstance.get(`/reviews/course/${courseId}`, { params }).then((res) => res.data),
  upsert: (courseId, data) => axiosInstance.post(`/reviews/course/${courseId}`, data).then((res) => res.data),
  delete: (id) => axiosInstance.delete(`/reviews/${id}`).then((res) => res.data),
  reply: (id, text) => axiosInstance.post(`/reviews/${id}/reply`, { text }).then((res) => res.data),
};
