var menuButton = document.getElementById("menu-btn");
var nav = document.getElementById("nav");
var navLinks = document.querySelectorAll(".nav-link");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");
  menuButton.classList.toggle("open");

  if (nav.classList.contains("open")) {
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Close menu");
  } else {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  }
});

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
    menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  });
});

var sections = document.querySelectorAll("main section");

function updateActiveLink() {
  var current = "";

  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.id;
    }
  });

  navLinks.forEach(function (link) {
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();

var themeButton = document.getElementById("theme-btn");

themeButton.addEventListener("click", function () {
  if (document.documentElement.getAttribute("data-theme") === "light") {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
    themeButton.setAttribute("aria-label", "Switch to light mode");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
    themeButton.setAttribute("aria-label", "Switch to dark mode");
  }
});

if (document.documentElement.getAttribute("data-theme") === "light") {
  themeButton.setAttribute("aria-label", "Switch to dark mode");
}

var skills = document.querySelector(".skills");

function checkSkills() {
  if (!skills) {
    return;
  }

  var top = skills.getBoundingClientRect().top;

  if (top < window.innerHeight - 80) {
    skills.classList.add("show");
    window.removeEventListener("scroll", checkSkills);
  }
}

window.addEventListener("scroll", checkSkills);
checkSkills();

document.getElementById("year").textContent = new Date().getFullYear();
