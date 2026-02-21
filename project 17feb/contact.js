const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");
const errorMsg = document.getElementById("errorMsg");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const company = document.getElementById("company").value.trim();
  const title = document.getElementById("title").value.trim();
  const message = document.getElementById("message").value.trim();

  successMsg.textContent = "";
  errorMsg.textContent = "";

  if (name === "" || email === "" || company === "" || title === "" || message === "") {
    errorMsg.textContent = "⚠️ Please fill in all fields!";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    errorMsg.textContent = "⚠️ Please enter a valid email!";
    return;
  }

  successMsg.textContent = "✅ Message sent successfully!";
  form.reset();
});