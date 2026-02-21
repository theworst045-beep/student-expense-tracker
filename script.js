const signInTab = document.getElementById("signInTab");
const signUpTab = document.getElementById("signUpTab");
const form = document.getElementById("authForm");
const button = form.querySelector("button");

let mode = "signin";

signInTab.onclick = () => {
  mode = "signin";
  signInTab.classList.add("active");
  signUpTab.classList.remove("active");
  button.textContent = "Sign In";
};

signUpTab.onclick = () => {
  mode = "signup";
  signUpTab.classList.add("active");
  signInTab.classList.remove("active");
  button.textContent = "Create Account";
};

form.onsubmit = (e) => {
  e.preventDefault();

  // TEMP: Direct redirect
  window.location.href = "dashboard.html";
};