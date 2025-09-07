// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCTn3RVx9v3xr3zMZyKnuMFRdADHG2B7L4",
  authDomain: "sit313-a96d4.firebaseapp.com",
  projectId: "sit313-a96d4",
  storageBucket: "sit313-a96d4.appspot.com",
  messagingSenderId: "95784069769",
  appId: "1:95784069769:web:1ad948b512956ea39b7458",
  measurementId: "G-W2GMTRECSZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export auth and db for use in other files
export const auth = getAuth(app);
export const db = getFirestore(app);