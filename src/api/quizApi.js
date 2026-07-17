import axiosInstance from './axiosInstance';

export const quizApi = {
  create: (data) => axiosInstance.post('/quizzes', data).then((res) => res.data),
  addQuestion: (quizId, data) => axiosInstance.post(`/quizzes/${quizId}/questions`, data).then((res) => res.data),
  updateQuestion: (questionId, data) =>
    axiosInstance.patch(`/quizzes/questions/${questionId}`, data).then((res) => res.data),
  deleteQuestion: (questionId) => axiosInstance.delete(`/quizzes/questions/${questionId}`).then((res) => res.data),
  getForEditing: (id) => axiosInstance.get(`/quizzes/${id}`).then((res) => res.data),
  getForTaking: (id) => axiosInstance.get(`/quizzes/${id}/take`).then((res) => res.data),
  submit: (id, data) => axiosInstance.post(`/quizzes/${id}/submit`, data).then((res) => res.data),
  getHistory: (id) => axiosInstance.get(`/quizzes/${id}/history`).then((res) => res.data),
  getAttemptDetails: (attemptId) => axiosInstance.get(`/quizzes/attempts/${attemptId}`).then((res) => res.data),
};
