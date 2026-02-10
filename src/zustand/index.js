import { create } from "zustand";

export const useUserApp = create((set) => ({
  user: null,
  authLoading: false,
  usersData: [],

  setUsers: (usersData) => {
    set((state) => ({
      ...state,
      usersData,
    }));
  },
  setAuthUser: (user) =>
    set((state) => ({
      ...state,
      user,
      authLoading: true,
    })),
}));
