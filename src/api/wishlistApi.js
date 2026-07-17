import axiosInstance from './axiosInstance';

export const wishlistApi = {
  getMyWishlist: () => axiosInstance.get('/wishlist').then((res) => res.data),
  add: (courseId) => axiosInstance.post(`/wishlist/${courseId}`).then((res) => res.data),
  remove: (courseId) => axiosInstance.delete(`/wishlist/${courseId}`).then((res) => res.data),
};
