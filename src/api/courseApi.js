import axiosInstance from './axiosInstance';

export const courseApi = {
  getAll: (params) => axiosInstance.get('/courses', { params }).then((res) => res.data),
  getBySlug: (slug) => axiosInstance.get(`/courses/${slug}`).then((res) => res.data),
  create: (data) => axiosInstance.post('/courses', data).then((res) => res.data),
  update: (id, data) => axiosInstance.patch(`/courses/${id}`, data).then((res) => res.data),
  togglePublish: (id) => axiosInstance.patch(`/courses/${id}/publish`).then((res) => res.data),
  delete: (id) => axiosInstance.delete(`/courses/${id}`).then((res) => res.data),
  uploadThumbnail: (id, formData) =>
    axiosInstance
      .patch(`/courses/${id}/thumbnail`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  uploadTrailer: (id, formData) =>
    axiosInstance
      .patch(`/courses/${id}/trailer`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  getInstructorCourses: (params) =>
    axiosInstance.get('/courses/instructor/my-courses', { params }).then((res) => res.data),
  getCourseStudents: (id, params) => axiosInstance.get(`/courses/${id}/students`, { params }).then((res) => res.data),
  getAllAdmin: (params) => axiosInstance.get('/courses/admin/all', { params }).then((res) => res.data),
};

export const sectionApi = {
  create: (courseId, data) => axiosInstance.post(`/courses/${courseId}/sections`, data).then((res) => res.data),
  update: (id, data) => axiosInstance.patch(`/sections/${id}`, data).then((res) => res.data),
  delete: (id) => axiosInstance.delete(`/sections/${id}`).then((res) => res.data),
  reorder: (courseId, orderedSectionIds) =>
    axiosInstance.patch(`/courses/${courseId}/sections/reorder`, { orderedSectionIds }).then((res) => res.data),
};

export const lessonApi = {
  create: (sectionId, data) => axiosInstance.post(`/sections/${sectionId}/lessons`, data).then((res) => res.data),
  getById: (id) => axiosInstance.get(`/lessons/${id}`).then((res) => res.data),
  update: (id, data) => axiosInstance.patch(`/lessons/${id}`, data).then((res) => res.data),
  uploadVideo: (id, formData, onUploadProgress) =>
    axiosInstance
      .patch(`/lessons/${id}/video`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      })
      .then((res) => res.data),
  uploadPdf: (id, formData) =>
    axiosInstance
      .patch(`/lessons/${id}/pdf`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  uploadResource: (id, formData) =>
    axiosInstance
      .post(`/lessons/${id}/resources`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((res) => res.data),
  deleteResource: (id, resourceId) =>
    axiosInstance.delete(`/lessons/${id}/resources/${resourceId}`).then((res) => res.data),
  delete: (id) => axiosInstance.delete(`/lessons/${id}`).then((res) => res.data),
};
