/*TASK 1*/
const shape = document.getElementById("shape");
const shapeBtn = document.getElementById("shapeBtn");
let isSquare = true;

shapeBtn.addEventListener("click", () => {
  if (isSquare) {
    shape.style.width = "160px";
  } else {
    shape.style.width = "100px";
  }
  isSquare = !isSquare;
});

/*TASK 2*/
const box = document.getElementById("box");
const toggleBox = document.getElementById("toggleBox");

toggleBox.addEventListener("click", () => {
  box.classList.toggle("hidden");
});

/*TASK 3*/
const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

/*TASK 4*/
const msgBtn = document.getElementById("msgBtn");
const message = document.getElementById("message");

msgBtn.addEventListener("click", () => {
  message.classList.toggle("hidden");
});

/*TASK 5*/
const liveInput = document.getElementById("liveInput");
const liveText = document.getElementById("liveText");

liveInput.addEventListener("input", () => {
  liveText.textContent = liveInput.value;
});

/*TASK 6*/
const form = document.getElementById("myForm");
const formResult = document.getElementById("formResult");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formResult.textContent = "Form submitted";
});

/*TASK 7*/
const colorBtn = document.getElementById("colorBtn");
const colorResult = document.getElementById("colorResult");

colorBtn.addEventListener("click", () => {
  const selected = document.querySelector('input[name="color"]:checked');
  if (selected) {
    colorResult.textContent = "Selected color: " + selected.value;
  } else {
    colorResult.textContent = "Select a color";
  }
});