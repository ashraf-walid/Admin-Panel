// store/authStore.js
import { create } from 'zustand';
import { auth } from '../services/firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut,
} from 'firebase/auth';

const useAuthStore = create((set) => ({
  currentUser: null,
  isAuthChecked: false,
  isAdmin: false,

  setCurrentUser: (user) => set({ currentUser: user }),
  clearCurrentUser: () => set({ currentUser: null }),
  setIsAdmin: (isAdmin) => set({ isAdmin }),

  signIn: async (email, password) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  },

  signUp: async (email, password) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  },

  signInWithGoogle: async () => {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    return userCredential.user;
  },

  signOutUser: async () => {
    await signOut(auth);
    set({ currentUser: null, isAdmin: false });
  },

  checkAdminStatus: async (user) => {
    if (!user) {
      set({ isAdmin: false });
      return false;
    }

    try {
      const idTokenResult = await user.getIdTokenResult(true);
      const isAdmin = idTokenResult.claims.admin === true;
      set({ isAdmin });
      return isAdmin;
    } catch (error) {
      console.error("فشل في جلب التوكن:", error);
      set({ isAdmin: false });
      return false;
    }
  },

  initializeAuthListener: () => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      set({ currentUser: user, isAuthChecked: true });
      
      if (user) {
        // التحقق من حالة المشرف عند تسجيل الدخول
        await useAuthStore.getState().checkAdminStatus(user);
      } else {
        set({ isAdmin: false });
      }
    });
    return unsubscribe;
  },
}));

export default useAuthStore;
