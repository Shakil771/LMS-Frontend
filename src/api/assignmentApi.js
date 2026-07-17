import axiosInstance from './axiosInstance';

export const assignmentApi = {
  create: (data) => axiosInstance.post('/assignments', data).then((res) => res.data),
  uploadAttachment: (id, formData) =>
    axiosInstance
      .post(`/assignments/${id}/attachments`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  getByCourse: (courseId) => axiosInstance.get(`/assignments/course/${courseId}`).then((res) => res.data),
  submit: (id, formData) =>
    axiosInstance
      .post(`/assignments/${id}/submit`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  getMySubmission: (id) => axiosInstance.get(`/assignments/${id}/my-submission`).then((res) => res.data),
  getSubmissions: (id) => axiosInstance.get(`/assignments/${id}/submissions`).then((res) => res.data),
  gradeSubmission: (submissionId, data) =>
    axiosInstance.patch(`/assignments/submissions/${submissionId}/grade`, data).then((res) => res.data),
};
