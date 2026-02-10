import { useEffect, useState } from "react";
import { auth } from "../firebase/config";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { useUserApp } from "../zustand";
import { toast } from "sonner";

export const useAuth = () => {
  const setAuthUser = useUserApp((state) => state.setAuthUser);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
    });
    return () => unsub();
  }, [setAuthUser]);

  // REGISTER
  const register = async ({ email, password, displayName, photoURL }) => {
    try {
      setLoading(true);
      const res = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(res.user, { displayName, photoURL });
    } catch (err) {
      setError(err.message);
      if (err.code === "auth/email-already-in-use") {
        toast.error(
          "Bunday foydalanuvchi emaili allaqachon royxatdan o'tgan !!!",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // SIGIN
  const signIn = async ({ email, password }) => {
    setLoading(true);
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        setLoading(false);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);
        if (errorCode === "auth/invalid-credential") {
          toast.error("user email or user password is wrong !!!");
        }
        setLoading(false);
      });
  };

  // SIGNOUT
  const logOut = () => {
    signOut(auth)
      .then(() => {
        toast.success("See you soon !!!");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return { register, signIn, logOut, loading, error };
};
