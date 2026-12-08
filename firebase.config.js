import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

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

export function signup(email, password) {
  return createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Signed up
      const user = userCredential.user;
      // ...
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      // ..
    });
}
