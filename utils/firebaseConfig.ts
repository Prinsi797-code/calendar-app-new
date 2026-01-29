import { getApps, initializeApp } from "firebase/app";
import {
  doc,
  getDoc,
  getFirestore,
} from "firebase/firestore";

//test data
// const firebaseConfig = {
//   apiKey: "AIzaSyD_olYPaEJtCmcBO25aNPGKbDtqAe3JI3k",
//   authDomain: "comment-picker-bebc8.firebaseapp.com",
//   projectId: "comment-picker-bebc8",
//   storageBucket: "comment-picker-bebc8.firebasestorage.app",
//   messagingSenderId: "478577646572",
//   appId: "1:478577646572:web:366cc297cc99e3b894fec9",
//   measurementId: "G-TR7W5HQNCP"
// };

// live data
const firebaseConfig = {
  apiKey: "AIzaSyDhGSoOjfoCWsjqeTvUM6nPC7KeFQgZVVE",
  authDomain: "calendar-bbfff.firebaseapp.com",
  projectId: "calendar-bbfff",
  storageBucket: "calendar-bbfff.firebasestorage.app",
  messagingSenderId: "629886363030",
  appId: "1:629886363030:web:d931d17bd93c00403129b7",
  measurementId: "G-GTQS9HQZ12"
};


// Initialize Firebase Only Once
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
}

const db = getFirestore(app);

// ------------------------------
// ⭐ FETCH APP CONFIG FROM FIRESTORE
// ------------------------------

export async function fetchAppConfig() {
  try {
    const ref = doc(db, "configs", "app_config"); 
    const snap = await getDoc(ref);

    if (snap.exists()) {
      const data = snap.data();
      console.log("Firestore Config Loaded:", data);
      return data;
    } else {
      console.log("No config document found!");
      return null;
    }
  } catch (error) {
    console.log("Firestore Config Fetch Failed:", error);
    return null;
  }
}
