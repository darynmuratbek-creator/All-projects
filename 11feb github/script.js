const themeToggle = document.getElementById("themeToggle");
const themeText = document.getElementById("themeText");
const themeIcon = document.getElementById("themeIcon");

function setTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("light");
    themeText.textContent = "DARK";
    themeIcon.src = "https://cdn-icons-png.flaticon.com/512/1163/1163661.png";
  } else {
    document.body.classList.remove("light");
    themeText.textContent = "LIGHT";
    themeIcon.src = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
  }

  localStorage.setItem("theme", theme);
}

themeToggle.addEventListener("click", () => {
  if (document.body.classList.contains("light")) {
    setTheme("dark");
  } else {
    setTheme("light");
  }
});

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  setTheme(savedTheme);
} else {
  setTheme("dark");
}