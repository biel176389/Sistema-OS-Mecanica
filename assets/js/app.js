import { login, logout, observeAuth, getUserProfile, authErrorMessage } from "./auth.js";

const loginView = document.querySelector("#login-view");
const appView = document.querySelector("#app-view");
const loginForm = document.querySelector("#login-form");
const loginButton = document.querySelector("#login-button");
const loginError = document.querySelector("#login-error");
const logoutButton = document.querySelector("#logout-button");
const userEmail = document.querySelector("#user-email");
const userName = document.querySelector("#user-name");
const userRoles = document.querySelector("#user-roles");
const profileError = document.querySelector("#profile-error");
const welcomeContent = document.querySelector("#welcome-content");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  loginError.textContent = "";
  loginButton.disabled = true;
  loginButton.textContent = "Entrando...";

  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;

  try {
    await login(email, password);
    loginForm.reset();
  } catch (error) {
    loginError.textContent = authErrorMessage(error);
  } finally {
    loginButton.disabled = false;
    loginButton.textContent = "Entrar no sistema";
  }
});

logoutButton.addEventListener("click", async () => {
  try {
    await logout();
  } catch (error) {
    console.error("Erro ao sair:", error);
  }
});

observeAuth(async (user) => {
  loginView.classList.toggle("hidden", Boolean(user));
  appView.classList.toggle("hidden", !user);
  profileError.textContent = "";
  welcomeContent.classList.add("hidden");
  userEmail.textContent = user?.email || "";
  userName.textContent = "";
  userRoles.textContent = "";

  if (!user) return;

  try {
    const profile = await getUserProfile(user.uid);

    if (!profile) {
      throw new Error("profile/not-found");
    }

    if (profile.ativo !== true) {
      throw new Error("profile/disabled");
    }

    if (!Array.isArray(profile.perfis) || profile.perfis.length === 0) {
      throw new Error("profile/no-role");
    }

    userName.textContent = profile.nome || user.email || "Usuário";
    userRoles.textContent = profile.perfis.join(", ");
    welcomeContent.classList.remove("hidden");
  } catch (error) {
    console.error("Erro ao carregar perfil:", error);
    const messages = {
      "profile/not-found": "Seu usuário está autenticado, mas o documento usuarios/{UID} não foi encontrado no Firestore.",
      "profile/disabled": "Seu cadastro está desativado. Procure o administrador.",
      "profile/no-role": "Seu cadastro ainda não possui um perfil de acesso."
    };
    profileError.textContent = messages[error.message] || authErrorMessage(error);
    profileError.classList.remove("hidden");
  }
});
