const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");
const faqItems = document.querySelectorAll(".faq-item");
const form = document.querySelector(".form");
const emailInput = document.getElementById("email");
const errorIcon = document.querySelector(".error-icon");
const errorText = document.querySelector(".error-text");
const darkBtn = document.querySelector(".dark-btn");
const scrollBtn = document.querySelector(".scrollTop");
const loginBtn = document.querySelector(".login-btn");
const modal = document.getElementById("loginModal");
const closeBtn = document.querySelector(".modal-close");

tabs.forEach((tab) => {
  tab.onclick = () => {
    tabs.forEach((t) => t.classList.remove("active"));
    contents.forEach((c) => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  };
});


faqItems.forEach((item) => {
  item.onclick = () => item.classList.toggle("active");
});


form.onsubmit = (e) => {
  e.preventDefault();

  if (emailInput.value.includes("@") && emailInput.value.includes(".")) {
    errorIcon.style.display = "none";
    errorText.style.display = "none";
    alert("Email accepted!");
    emailInput.value = "";
  } else {
    errorIcon.style.display = "block";
    errorText.style.display = "block";
  }
};



darkBtn.onclick = () => {
  document.body.classList.toggle("dark");
  darkBtn.textContent = document.body.classList.contains("dark") ? "LIGHT" : "DARK";
};



window.onscroll = () => {
  scrollBtn.style.display = window.scrollY > 400 ? "block" : "none";
};

scrollBtn.onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};



loginBtn.onclick = () => {
  modal.style.display = "flex";
};

closeBtn.onclick = () => {
  modal.style.display = "none";
};
