import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAIAjwhxOMP3zEhVUrMany6xat6LMW7Tu0",
  authDomain: "project-e644e.firebaseapp.com",
  projectId: "project-e644e",
  storageBucket: "project-e644e.firebasestorage.app",
  messagingSenderId: "998498175491",
  appId: "1:998498175491:web:3f9d66a33781bc53bb5c36",
};

const app = initializeApp(firebaseConfig);
const firebase_db = getFirestore(app);
const auth = getAuth(app);

export { firebase_db, auth, app };
//to call from the database, import {firebase_db} from "../firebase"
//getDocs(collection(firebase_db, "users")); will get all the users from the database
//the structure of the database is shown on the slack
