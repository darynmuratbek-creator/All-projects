const nameInput = document.querySelector("#nameInput");
const ageInput = document.querySelector("#ageInput");
const genderRadios = document.querySelectorAll("input[name='gender']");
const agreeCheck = document.querySelector("#agreeCheck");
const form = document.querySelector("#profileForm");

const previewName = document.querySelector("#previewName");
const previewAge = document.querySelector("#previewAge");
const previewGender = document.querySelector("#previewGender");
const agreeText = document.querySelector("#agreeText");

nameInput.addEventListener("input", () => {
  previewName.textContent = nameInput.value || "Student Name";
});


ageInput.addEventListener("input", () => {
  previewAge.textContent = `Age: ${ageInput.value || "-"}`;
});


genderRadios.forEach(radio => {
  radio.addEventListener("change", () => {
    previewGender.textContent = `Gender: ${radio.value}`;
  });
});


agreeCheck.addEventListener("change", () => {
  agreeText.classList.toggle("hidden", !agreeCheck.checked);
});


form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!agreeCheck.checked) {
    alert("You must agree to terms!");
    return;
  }
  alert("Form submitted successfully!");
});