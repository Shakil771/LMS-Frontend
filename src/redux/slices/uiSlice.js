import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    isMobileMenuOpen: false,
    isDashboardSidebarCollapsed: false,
  },
  reducers: {
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
    toggleDashboardSidebar: (state) => {
      state.isDashboardSidebarCollapsed = !state.isDashboardSidebarCollapsed;
    },
  },
});

export const { toggleMobileMenu, closeMobileMenu, toggleDashboardSidebar } = uiSlice.actions;
export default uiSlice.reducer;
