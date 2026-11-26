import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCpGYYKzSYC9BnkSkHR8sHgPF-6Sn9tT-0",
  authDomain: "sistema-os-fada1.firebaseapp.com",
  projectId: "sistema-os-fada1",
  storageBucket: "sistema-os-fada1.firebasestorage.app",
  messagingSenderId: "635064696786",
  appId: "1:635064696786:web:2fca8a65d3d4836efe120b"
};

export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);