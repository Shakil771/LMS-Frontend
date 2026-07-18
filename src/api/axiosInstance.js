// import axios from 'axios';

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

// const axiosInstance = axios.create({
//   baseURL: API_BASE_URL,
//   withCredentials: true, // sends httpOnly accessToken/refreshToken cookies
//   headers: { 'Content-Type': 'application/json' },
// });

// let isRefreshing = false;
// let pendingQueue = [];

// const processQueue = (error) => {
//   pendingQueue.forEach(({ resolve, reject }) => {
//     if (error) reject(error);
//     else resolve();
//   });
//   pendingQueue = [];
// };

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;
//     const status = error.response?.status;

//     // Don't attempt refresh for the refresh/login endpoints themselves
//     const isAuthEndpoint =
//       originalRequest.url.includes('/auth/refresh-token') || originalRequest.url.includes('/auth/login');

//     if (status === 401 && !originalRequest._retry && !isAuthEndpoint) {
//       if (isRefreshing) {
//         return new Promise((resolve, reject) => {
//           pendingQueue.push({ resolve, reject });
//         }).then(() => axiosInstance(originalRequest));
//       }

//       originalRequest._retry = true;
//       isRefreshing = true;

//       try {
//         await axiosInstance.post('/auth/refresh-token');
//         processQueue(null);
//         return axiosInstance(originalRequest);
//       } catch (refreshError) {
//         processQueue(refreshError);
//         // Refresh failed - the user's session is truly over. Redirect to login.
//         window.location.href = '/login';
//         return Promise.reject(refreshError);
//       } finally {
//         isRefreshing = false;
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// export default axiosInstance;


import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

let isRefreshing = false;
let pendingQueue = [];

const processQueue = (error) => {
  pendingQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve();
  });
  pendingQueue = [];
};

const clearSessionAndRedirect = async () => {
  const { store } = await import('../redux/store');
  const { setUser } = await import('../redux/slices/authSlice');
  store.dispatch(setUser(null));
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    const isAuthEndpoint =
      originalRequest.url.includes('/auth/refresh-token') || originalRequest.url.includes('/auth/login');

    if (status === 401 && !originalRequest._retry && !isAuthEndpoint) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          pendingQueue.push({ resolve, reject });
        }).then(() => axiosInstance(originalRequest));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await axiosInstance.post('/auth/refresh-token');
        processQueue(null);
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        await clearSessionAndRedirect();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;