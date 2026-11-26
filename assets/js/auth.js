import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";

export function login(email, password) {
  return signInWithEmailAndPassword(auth, email.trim(), password);
}

export function logout() {
  return signOut(auth);
}

export function observeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

export async function getUserProfile(uid) {
  const profileRef = doc(db, "usuarios", uid);
  const profileSnapshot = await getDoc(profileRef);
  return profileSnapshot.exists() ? profileSnapshot.data() : null;
}

export function authErrorMessage(error) {
  const messages = {
    "auth/invalid-credential": "E-mail ou senha incorretos.",
    "auth/user-disabled": "Este usuário está desativado. Procure o administrador.",
    "auth/too-many-requests": "Muitas tentativas. Aguarde alguns minutos e tente novamente.",
    "auth/network-request-failed": "Falha de conexão. Verifique sua internet.",
    "permission-denied": "O Firestore ainda não permite consultar seu perfil. Confira as regras de segurança publicadas no Firebase.",
    "unavailable": "Não foi possível acessar o banco de dados. Verifique sua conexão e tente novamente."
  };
  return messages[error?.code] || "Não foi possível carregar seu perfil. Tente novamente ou procure o administrador.";
}
