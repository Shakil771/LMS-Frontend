import axiosInstance from './axiosInstance';

export const paymentApi = {
  createCheckout: (courseId) => axiosInstance.post(`/payments/checkout/${courseId}`).then((res) => res.data),
  confirmPayment: (sessionId) => axiosInstance.get(`/payments/confirm/${sessionId}`).then((res) => res.data),
  getMyPayments: (params) => axiosInstance.get('/payments/my-payments', { params }).then((res) => res.data),
  getInstructorEarnings: () => axiosInstance.get('/payments/instructor/earnings').then((res) => res.data),
  getAllAdmin: (params) => axiosInstance.get('/payments', { params }).then((res) => res.data),
};
