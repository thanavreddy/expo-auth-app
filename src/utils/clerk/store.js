import { create } from "zustand";
import { getCurrentUser, isAuthenticated } from "./api";

/**
 * Clerk authentication store
 * Manages user state and auth status
 */
export const useClerkAuth = create((set) => ({
  isLoaded: false,
  isSignedIn: false,
  user: null,

  /**
   * Initialize auth state from secure storage
   */
  initialize: async () => {
    try {
      const [authenticated, userData] = await Promise.all([
        isAuthenticated(),
        getCurrentUser(),
      ]);

      set({
        isLoaded: true,
        isSignedIn: authenticated,
        user: userData,
      });
    } catch (error) {
      console.error("Initialize auth error:", error);
      set({
        isLoaded: true,
        isSignedIn: false,
        user: null,
      });
    }
  },

  /**
   * Update user state after sign in or sign up
   */
  setUser: (userData) => {
    set({
      isSignedIn: true,
      user: userData,
    });
  },

  /**
   * Clear user state after sign out
   */
  clearUser: () => {
    set({
      isSignedIn: false,
      user: null,
    });
  },
}));
