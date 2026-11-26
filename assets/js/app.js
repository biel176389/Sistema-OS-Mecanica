import { login, logout, observeAuth, authErrorMessage } from "./auth.js";

const loginView = document.querySelector("#login-view");
const appView = document.querySelector("#app-view");
const loginForm = document.querySelector("#login-form");
const loginButton = document.querySelector("#login-button");
const loginError = document.querySelector("#login-error");
const logoutButton = document.querySelector("#logout-button");
const userEmail = document.querySelector("#user-email");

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

observeAuth((user) => {
  const authenticated = Boolean(user);
  loginView.classList.toggle("hidden", authenticated);
  appView.classList.toggle("hidden", !authenticated);
  userEmail.textContent = user?.email || "";
});