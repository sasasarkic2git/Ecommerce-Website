// navbar 
const navbar = document.querySelector(".navbar");
const menuBtn = document.querySelector("#menu-btn");
const menuBtnIcon = document.querySelector("#menu-btn i");

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("open");
  const isOpen = navbar.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars");
});

navbar.addEventListener("click", () => {
  navbar.classList.remove("open");
  menuBtnIcon.setAttribute("class", "fa-solid fa-bars");
});

document.addEventListener("keydown", (e) => {
  if(e.key === "Escape") {
    navbar.classList.remove("open");
    menuBtnIcon.setAttribute("class", "fa-solid fa-bars");
  }
});


// form
const login = document.getElementById("login");
const register = document.getElementById("register");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const indicator = document.getElementById("indicator");

register.addEventListener("click", () => {
  indicator.style.transform = "translateX(37px)";
  indicator.style.width = "100px";
  registerForm.style.transform = "translateX(0)";
  loginForm.style.transform = "translateX(-100%)";
});

login.addEventListener("click", () => {
  indicator.style.transform = "translateX(-40px)";
  indicator.style.width = "80px";
  registerForm.style.transform = "translateX(110%)";
  loginForm.style.transform = "translateX(0)";
});

