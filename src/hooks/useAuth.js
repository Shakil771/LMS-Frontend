import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { loginUser, logoutUser, registerUser, clearAuthError } from '../redux/slices/authSlice';

/**
 * Provides authentication state and bound action creators to components.
 */
export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, isInitializing, status, error } = useSelector((state) => state.auth);

  const login = useCallback((credentials) => dispatch(loginUser(credentials)), [dispatch]);
  const register = useCallback((payload) => dispatch(registerUser(payload)), [dispatch]);
  const logout = useCallback(() => dispatch(logoutUser()), [dispatch]);
  const clearError = useCallback(() => dispatch(clearAuthError()), [dispatch]);

  return {
    user,
    isAuthenticated,
    isInitializing,
    isLoading: status === 'loading',
    error,
    login,
    register,
    logout,
    clearError,
  };
};
