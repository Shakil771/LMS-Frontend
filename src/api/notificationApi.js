import axiosInstance from './axiosInstance';

export const notificationApi = {
  getAll: (params) => axiosInstance.get('/notifications', { params }).then((res) => res.data),
  markAsRead: (id) => axiosInstance.patch(`/notifications/${id}/read`).then((res) => res.data),
  markAllAsRead: () => axiosInstance.patch('/notifications/read-all').then((res) => res.data),
  delete: (id) => axiosInstance.delete(`/notifications/${id}`).then((res) => res.data),
};
