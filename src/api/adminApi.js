import axiosInstance from './axiosInstance';

export const adminApi = {
  getOverview: () => axiosInstance.get('/admin/analytics/overview').then((res) => res.data),
  getRevenueTrend: () => axiosInstance.get('/admin/analytics/revenue-trend').then((res) => res.data),
  getTopCourses: (params) => axiosInstance.get('/admin/analytics/top-courses', { params }).then((res) => res.data),
  getUserGrowth: () => axiosInstance.get('/admin/analytics/user-growth').then((res) => res.data),
};

export const instructorApi = {
  getDashboard: () => axiosInstance.get('/instructor/dashboard').then((res) => res.data),
};
