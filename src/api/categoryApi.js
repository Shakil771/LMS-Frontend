import axiosInstance from './axiosInstance';

export const categoryApi = {
  getAll: (params) => axiosInstance.get('/categories', { params }).then((res) => res.data),
  getById: (id) => axiosInstance.get(`/categories/${id}`).then((res) => res.data),
  create: (data) => axiosInstance.post('/categories', data).then((res) => res.data),
  update: (id, data) => axiosInstance.patch(`/categories/${id}`, data).then((res) => res.data),
  delete: (id) => axiosInstance.delete(`/categories/${id}`).then((res) => res.data),
};
