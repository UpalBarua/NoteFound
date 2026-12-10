import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBZAVovzEvouci1BrI1lRoYIGbWcD8j7A0",
  authDomain: "notefound.firebaseapp.com",
  projectId: "notefound",
  storageBucket: "notefound.firebasestorage.app",
  messagingSenderId: "755157080353",
  appId: "1:755157080353:web:6703b36e00f7276f5e0660",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth();

export async function signup(email, password) {
  try {
    const response = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    if (response.user) {
      return {
        success: true,
        message: "🎉 Account created successfully!",
      };
    }
  } catch (error) {
    const errorMessage = error.message;

    return {
      success: false,
      message: `😢 Failed to create account: ${errorMessage}`,
    };
  }
}

export async function signin(email, password) {
  try {
    const response = await signInWithEmailAndPassword(auth, email, password);

    if (response.user) {
      return {
        success: true,
        message: "🎉 Signed in successfully!",
      };
    }
  } catch (error) {
    const errorMessage = error.message;

    return {
      success: false,
      message: `😢 Failed to sign in: ${errorMessage}`,
    };
  }
}
