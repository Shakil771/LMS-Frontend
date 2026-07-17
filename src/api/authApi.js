import axiosInstance from './axiosInstance';

export const authApi = {
  register: (data) => axiosInstance.post('/auth/register', data).then((res) => res.data),
  login: (data) => axiosInstance.post('/auth/login', data).then((res) => res.data),
  logout: () => axiosInstance.post('/auth/logout').then((res) => res.data),
  verifyEmail: (token) => axiosInstance.post('/auth/verify-email', { token }).then((res) => res.data),
  resendVerification: (email) => axiosInstance.post('/auth/resend-verification', { email }).then((res) => res.data),
  forgotPassword: (email) => axiosInstance.post('/auth/forgot-password', { email }).then((res) => res.data),
  resetPassword: (data) => axiosInstance.post('/auth/reset-password', data).then((res) => res.data),
  changePassword: (data) => axiosInstance.patch('/auth/change-password', data).then((res) => res.data),
  getMe: () => axiosInstance.get('/auth/me').then((res) => res.data),
};
