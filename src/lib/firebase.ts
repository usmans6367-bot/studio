
// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { 
  getAuth,
  signInWithPhoneNumber as firebaseSignInWithPhoneNumber,
  RecaptchaVerifier,
  type ConfirmationResult
} from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "edupulse-8s775",
  appId: "1:143256986746:web:105f20e14d2b1289e2c7c3",
  storageBucket: "edupulse-8s775.firebasestorage.app",
  apiKey: "AIzaSyDAVz_0zpECl4ZGq6U161Zr0fTBO5d6MO0",
  authDomain: "edupulse-8s775.firebaseapp.com",
  messagingSenderId: "143256986746",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

// Phone Authentication functions
const signInWithPhoneNumber = (phoneNumber: string, appVerifier: RecaptchaVerifier) => {
  return firebaseSignInWithPhoneNumber(auth, phoneNumber, appVerifier);
};

const verifyOtp = (confirmationResult: ConfirmationResult, otp: string) => {
  return confirmationResult.confirm(otp);
};


export { app, auth, signInWithPhoneNumber, verifyOtp, RecaptchaVerifier };
