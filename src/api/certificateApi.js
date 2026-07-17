import axiosInstance from './axiosInstance';

export const certificateApi = {
  generate: (courseId) => axiosInstance.post(`/certificates/${courseId}/generate`).then((res) => res.data),
  getMyCertificates: () => axiosInstance.get('/certificates/my-certificates').then((res) => res.data),
  verify: (certificateId) => axiosInstance.get(`/certificates/verify/${certificateId}`).then((res) => res.data),
  getAllAdmin: (params) => axiosInstance.get('/certificates/admin/all', { params }).then((res) => res.data),
};
