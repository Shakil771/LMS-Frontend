import axiosInstance from './axiosInstance';

export const userApi = {
  updateProfile: (data) => axiosInstance.patch('/users/me', data).then((res) => res.data),
  updateAvatar: (formData) =>
    axiosInstance
      .patch('/users/me/avatar', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  getInstructorProfile: (id) => axiosInstance.get(`/users/instructors/${id}`).then((res) => res.data),
  getEnrollmentSummary: () => axiosInstance.get('/users/me/enrollment-summary').then((res) => res.data),
  getAllAdmin: (params) => axiosInstance.get('/users', { params }).then((res) => res.data),
  getByIdAdmin: (id) => axiosInstance.get(`/users/${id}`).then((res) => res.data),
  toggleSuspend: (id, reason) => axiosInstance.patch(`/users/${id}/suspend`, { reason }).then((res) => res.data),
  deleteAdmin: (id) => axiosInstance.delete(`/users/${id}`).then((res) => res.data),
};
