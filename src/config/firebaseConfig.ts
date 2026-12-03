import {initializeApp} from "firebase/app";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {apiKey: "AIzaSyC1VVpO0uhtvYH_AwTEPmEzfH6w91EWWDk",
  authDomain: "campuslostandfound-72db0.firebaseapp.com",
  projectId: "campuslostandfound-72db0",
  storageBucket: "campuslostandfound-72db0.firebasestorage.app",
  messagingSenderId: "22823299259",
  appId: "1:22823299259:web:4bbc40d3caf29054c6e19e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);