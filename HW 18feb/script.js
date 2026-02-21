// TASK 1: Dynamic Buttons Panel
const colorBox = document.getElementById("colorBox");
const buttons = document.querySelectorAll(".btn-panel button");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const color = btn.dataset.color;
    colorBox.style.background = color;
    colorBox.textContent = "Selected color: " + color;
  });
});

// TASK 2: Portfolio Navigation
const menuButtons = document.querySelectorAll(".menu button");
const pageContent = document.getElementById("pageContent");

menuButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    menuButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const page = btn.dataset.page;

    if (page === "home") pageContent.textContent = "Welcome to Home page 🏠";
    if (page === "portfolio") pageContent.textContent = "My Portfolio works 🎨";
    if (page === "blog") pageContent.textContent = "This is my Blog ✍️";
    if (page === "contact") pageContent.textContent = "Contact me 📞";
  });
});

// TASK 3: Task Manager (ToDo)
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let taskCount = 0;

addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("Write something!");
    return;
  }

  if (taskCount >= 10) {
    alert("You can add максимум 10 задач!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${text}</span>
    <div class="todo-actions">
      <button class="done-btn">Done</button>
      <button class="delete-btn">Delete</button>
    </div>
  `;

  taskList.appendChild(li);
  taskInput.value = "";
  taskCount++;
});

taskList.addEventListener("click", (e) => {
  if (e.target.classList.contains("done-btn")) {
    e.target.closest("li").classList.toggle("done");
  }

  if (e.target.classList.contains("delete-btn")) {
    e.target.closest("li").remove();
    taskCount--;
  }
});

// TASK 4: Rating Stars
const stars = document.querySelectorAll(".star");
const ratingText = document.getElementById("ratingText");

stars.forEach(star => {
  star.addEventListener("click", () => {
    const rate = star.dataset.rate;

    stars.forEach(s => s.classList.remove("active"));

    stars.forEach(s => {
      if (s.dataset.rate <= rate) {
        s.classList.add("active");
      }
    });

    ratingText.textContent = "Your rating: " + rate;
  });
});

// TASK 5: Product Cards (Delegation)
const products = document.getElementById("products");
const cart = document.getElementById("cart");

products.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-btn")) {
    const name = e.target.dataset.name;

    const li = document.createElement("li");
    li.textContent = name;

    cart.appendChild(li);
  }
});