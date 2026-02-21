/*const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");

btn1.addEventListener("click", function(){
    btn1.textContent = "Clicked 1";
});

btn2.addEventListener("click", function(){
    btn2.textContent = "Clicked 2";
});*/


/*const box = document.getElementById("box");

box.addEventListener("click", function(event){
    console.log("event:", event);
    console.log("event.target:", event.target);
});*/


/*const cards = document.getElementById("card");

cards.addEventListener("click", function(event) {
    if (event.target.classList.contains("card")) {
        event.target.style.backgroundColor = "lightblue";
    }
});*/


/*const list = document.getElementById("list");

list.addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON") {
        event.target.parentElement.remove();
    }
});*/


/*const colors = document.getElementById("colors");

colors.addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON") {
        const color = event.target.dataset.color;
        document.body.style.backgroundColor = color;
    }
});*/


/*const table = document.getElementById("table");

table.addEventListener("click", function(event) {
    if (event.target.tagName === "TD") {
        event.target.style.backgroundColor = "yellow";
    }
});
*/

/*const box = document.getElementById("box");
const result = document.getElementById("result");

box.addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON") {
        const number = event.target.dataset.number;
        result.textContent = number;
    }
});*/


// const box = document.getElementById("box");
// const result = document.getElementById("result");

// let total = 0; // жиналатын сан

// box.addEventListener("click", function(event) {
//     if (event.target.tagName === "BUTTON") {
//         const number = Number(event.target.dataset.number);
//         total += number; // қосылып отырады
//         result.textContent = total;
//     }
// });


// const input = document.getElementById("taskInput");
// const addBtn = document.getElementById("addBtn");
// const list = document.getElementById("list");

// addBtn.addEventListener("click", function() {
//     const taskText = input.value;
//     if (taskText) {
//         const li = document.createElement("li");
//         li.textContent = taskText;
//         list.appendChild(li);
//         input.value = "";
//     }
// });


// const form = document.getElementById("todoForm");
// const input = document.getElementById("taskInput");
// const list = document.getElementById("list");

// form.addEventListener("submit", function(event) {

//     event.preventDefault();

//     if (input.value.trim() === "") return;

//     const li = document.createElement("li");

//     li.textContent = input.value;

//     const btn = document.createElement("button");
//     btn.textContent = "Delete";
//     btn.classList.add("delete");

//     li.appendChild(btn);

//     list.appendChild(li);

//     input.value = "";
// });

// list.addEventListener("click", function(event) {
//     if (event.target.classList.contains("delete")) {
//         event.target.parentElement.remove();
//     }

//     if (event.target.tagName === "LI") {
//         event.target.classList.toggle("done");
//     }
// });



// const openBtn = document.getElementById("openBtn");
// const closeBtn = document.getElementById("closeBtn");
// const modal = document.getElementById("modal");

// openBtn.addEventListener("click", function() {
//     modal.classList.add("show");
// });

// closeBtn.addEventListener("click", function() {
//     modal.classList.remove("show");
// });



// const openBtn = document.getElementById("openBtn");
// const closeBtn = document.getElementById("closeBtn");
// const modal = document.getElementById("modal");

// function openModal() {
//     modal.classList.add("show");
//     document.body.classList.add("no-scroll");
// };

// function closeModal() {
//     modal.classList.remove("show");
//     document.body.classList.remove("no-scroll");
// };

// openBtn.addEventListener("click", openModal);
// closeBtn.addEventListener("click", closeModal);

// modal.addEventListener("click", function(event) {
//     if (event.target === modal) {
//         closeModal();
//     }
// });

// document.addEventListener("keydown", function(event) {
//     if (event.key === "Escape") {
//         closeModal();
//     }
// });


// const menu = document.getElementById("menu");
// const pages = document.querySelectorAll(".page");

// menu.addEventListener("click", function(event) {
//   if (event.target.tagName === "LI") {
    
//     document.querySelectorAll("#menu li").forEach(function(item) {
//       item.classList.remove("active");
//     });
    
//     event.target.classList.add("active");
    
//     const pageName = event.target.dataset.page;
    
//     pages.forEach(function(section) {
//       section.classList.remove("active-page");
      
//       if (section.dataset.content === pageName) {
//         section.classList.add("active-page");
//       }
//     });
//   }
// });



// const students = ["Ali", "Dana", "Aruzhan"];
// const list = document.querySelector("#list");

// students.forEach(function (name) {
//     list.innerHTML += `<li>${name}</li>`;
// });


// const students = [
//     { name: "Ali", course: 1},
//     { name: "Dana", course: 2},
//     { name: "Aruzhan", course: 1}
// ];
// const list = document.querySelector("#list");

// students.forEach(function (student) {
//     list.innerHTML += `
//     <li>
//         ${student.name} - Course: ${student.course}
//     </li>
//     `;
// });



// const students = [
//     {name: "Ali", course:1},
//     {name: "Dana", course:2},
//     {name: "Aruzhan", course:1}
// ]

// const list = document.querySelector("#list");
// const btn = document.querySelector("#btn");

// function render(arr) {
//     list.innerHTML = "";

//     arr.forEach(function(student){
//         list.innerHTML += `
//     <li>
//     ${student.name} - Course: ${student.course}
//     </li>
//     `;
//     })
// }

// render(students);

// btn.addEventListener("click", function(){
//     const filtered = students.filter(function(student){
//         return student.course === 1;
//     });
//     render(filtered);
// })


// const numbers = [1, 2, 3, 4, 5, 6];
// const list = document.querySelector("#list");
// const btn = document.querySelector("#btn");
// function render (arr){
//     list.innerHTML = "";
//     arr.forEach(function(num){
//         list.innerHTML +=`<li>${num}</li>`
//     })
// }

// render (numbers);

// btn.addEventListener("click", function(){
//     const even = numbers.filter(function(num){
//         return num % 2 === 0;
//     });
//     render(even);
// })




// const products = [
//     { name: "Phone", price: 300},
//     { name: "Laptop", price: 1000},
//     { name: "Tablet", price: 450}
// ];

// const list = document.querySelector("#list");
// const btn = document.querySelector("#btn");

// function render (arr){
//     list.innerHTML = "";

//     arr.forEach(function(product){
//         list.innerHTML += `<li>${product.name} - ${product.price}$</li>`
//     })
// }

// render(products);

// btn.addEventListener("click", function(){
//     const cheap = products.filter(function(product){
//         return product.price < 500;
//     });
//     render(cheap);
// })




// const students = ["Ali", "Dana", "Aruzhan", "Nursultan"];
// const list = document.querySelector("#list");
// const search = document.querySelector("#search");

// function render(arr){
//     list.innerHTML = "";

//     arr.forEach(function(name){
//         list.innerHTML += `<li>${name}</li>`;
//     });
// }

// render(students);

// search.addEventListener("input", function(){
//     const value = search.value.toLowerCase();
//     const filtered = students.filter(function(name){
//         return name.toLowerCase().includes(value);
//     });
//     render(filtered);
// });



// const students = [
//   "Arjun", "Ravi", "Rahul", "Amit", "Vikram", "Rajesh", "Sanjay", "Deepak",
//   "Karan", "Rohit", "Anil", "Manish", "Prakash", "Suresh", "Ajay", "Nikhil",
//   "Ashok", "Vivek", "Harsh", "Akash", "Varun", "Aditya", "Krishna", "Ramesh",
//   "Mohit", "Shivam", "Sachin", "Siddharth", "Gaurav", "Abhishek", "Pankaj",
//   "Suraj", "Naveen", "Vishal", "Arvind", "Mukesh", "Jatin", "Sameer", "Raghav",
//   "Dev", "Shankar", "Prem", "Kishore", "Dinesh", "Mahesh", "Bhavesh", "Yash",
//   "Tarun", "Raj", "Rohan"
// ];
// const list = document.querySelector("#list");
// const search = document.querySelector("#search");

// function render(arr){
//     list.innerHTML = "";

//     arr.forEach(function(name){
//         list.innerHTML += `<li>${name}</li>`;
//     });
// }

// render(students);

// search.addEventListener("input", function(){
//     const value = search.value.toLowerCase();
//     const filtered = students.filter(function(name){
//         return name.toLowerCase().includes(value);
//     });
//     render(filtered);
// });


// const students = ["Ali", "Dana", "Aruzhan", "Nursultan", "Madi", "Aigerim"];
// const original = [... students]; 
// const list = document.querySelector("#list");
// const azBtn = document.querySelector ("#az");
// const zaBtn = document.querySelector ("#za");
// const resetBtn = document.querySelector("#reset");
// function render (arr) {
//     list.innerHTML = "";
//     arr.forEach (function (name) {
//         list. innerHTML += `<li>${name}</li>`;
//     }) ;
// }
// render (students) ;
// azBtn.addEventListener("click", function() {
//     const sorted = [... students].sort();
//     render (sorted);
// });
// zaBtn.addEventListener("click", function() {
//     const sorted = [... students].sort().reverse();
//     render (sorted) ;
// });
// resetBtn.addEventListener("click", function() {
//     render(original);
// });



// const students = [
//   { name: "Ali", surname: "Karimov", age: 18, course: 1 },
//   { name: "Dana", surname: "Iskakova", age: 19, course: 2 },
//   { name: "Aruzhan", surname: "Sadykova", age: 18, course: 1 },
//   { name: "Nursultan", surname: "Bekov", age: 21, course: 3 },
//   { name: "Madi", surname: "Tulegenov", age: 20, course: 2 },
//   { name: "Aigerim", surname: "Nurgalieva", age: 18, course: 1 },
//   { name: "Zan", surname: "Askarov", age: 19, course: 1 },
//   { name: "Asyl", surname: "Kenzhebek", age: 22, course: 3 },
//   { name: "Zeynep", surname: "Yilmaz", age: 20, course: 2 },
//   { name: "Malik", surname: "Abdullaev", age: 19, course: 2 },
//   { name: "Gulim", surname: "Saparova", age: 21, course: 3 },
//   { name: "Yakub", surname: "Aliev", age: 18, course: 1 },
//   { name: "Balym", surname: "Kuatova", age: 20, course: 2 },
//   { name: "Nurbergen", surname: "Tursynov", age: 18, course: 1 },
//   { name: "Tanya", surname: "Ivanova", age: 19, course: 1 },
//   { name: "Linara", surname: "Zhumabekova", age: 20, course: 2 },
//   { name: "Pikon", surname: "Muratov", age: 22, course: 3 },
// ];

// const list = document.querySelector("#list");
// const searchInput = document.querySelector("#search");
// const courseSelect = document.querySelector("#course");
// const ageSelect = document.querySelector("#age");
// const sortSelect = document.querySelector("#sort");
// const resetBtn = document.querySelector("#reset");

// function render(arr) {
//   list.innerHTML = "";
//   arr.forEach(s => {
//     const li = document.createElement("li");
//     li.innerHTML = `
//       <strong>${s.name} ${s.surname}</strong>
//       <span class="badge">Age: ${s.age}</span>
//       <span class="badge">Course: ${s.course}</span>
//     `;
//     list.appendChild(li);
//   });
// }

// function applyAll() {
//   const text = searchInput.value.toLowerCase().trim();
//   const courseValue = courseSelect.value;
//   const ageValue = ageSelect.value;
//   const sortValue = sortSelect.value;

//   let result = students;

//   if (text !== "") {
//     result = result.filter(s =>
//       s.name.toLowerCase().includes(text) ||
//       s.surname.toLowerCase().includes(text)
//     );
//   }

//   if (courseValue !== "all") result = result.filter(s => s.course === Number(courseValue));
//   if (ageValue !== "all") result = result.filter(s => s.age === Number(ageValue));

//   if (sortValue === "az") result.sort((a,b) => a.name.localeCompare(b.name));
//   if (sortValue === "za") result.sort((a,b) => b.name.localeCompare(a.name));
//   if (sortValue === "ageUp") result.sort((a,b) => a.age - b.age);
//   if (sortValue === "ageDown") result.sort((a,b) => b.age - a.age);

//   render(result);
// }

// searchInput.addEventListener("input", applyAll);
// courseSelect.addEventListener("change", applyAll);
// ageSelect.addEventListener("change", applyAll);
// sortSelect.addEventListener("change", applyAll);
// resetBtn.addEventListener("click", () => {
//   searchInput.value = "";
//   courseSelect.value = "all";
//   ageSelect.value = "all";
//   sortSelect.value = "none";
//   render(students);
// });

// render(students);


// let students = [];

// const list = document.querySelector("#list");
// const nameInput = document.querySelector("#nameInput");
// const addBtn = document.querySelector("#addBtn");

// function render() {
//   list.innerHTML = "";

//   students.forEach(function(name, index) {
//     list.innerHTML += `
//       <li>
//         ${name}
//         <button onclick="deleteStudent(${index})">Delete</button>
//       </li>
//     `;
//   });
// }

// function deleteStudent(index) {
//   students.splice(index, 1);
//   render();
// }

// addBtn.addEventListener("click", function() {
//   const value = nameInput.value.trim();
//   if (!value) return;

//   students.push(value);
//   nameInput.value = "";
//   render();
// });


// const input = document.querySelector("#input");
// const saveBtn = document.querySelector("#saveBtn");

// saveBtn.addEventListener("click", function(){
//   localStorage.setItem("username", input.value);
// });


// const input = document.querySelector("#input");
// const addBtn = document.querySelector("#addBtn");
// const list = document.querySelector("#list")

// function render() {
//   list.innerHTML = "";
//   names.forEach(function(name){
//     list.innerHTML += `<li>${name}</li>`;
//   });
// }

// function saveToStorage(){
//   localStorage.setItem("names", JSON.stringify(names));
// }

// addBtn.addEventListener("click", function(){
//   const value = input.value.trim();
//   if (!value) return;

//   names.push(value);
//   saveToStorage();
//   render();

//   input.value = ""
// });

// if (localStorage.getItem("names")){
//   names = JSON.parse(localStorage.getItem("names"));
// }
// render ();



//    let names = [];

// const input = document.querySelector("#input");
// const addBtn = document.querySelector("#addBtn");
// const list = document.querySelector("#list");

// function render() {
//   list.innerHTML = "";

//   names.forEach(function(name, index) {
//     const li = document.createElement("li");
//     li.textContent = name;

//     const deleteBtn = document.createElement("button");
//     deleteBtn.textContent = "Delete";

//     deleteBtn.addEventListener("click", function() {
//       deleteName(index);
//     });

//     li.appendChild(deleteBtn);
//     list.appendChild(li);
//   });
// }

// function saveToStorage() {
//   localStorage.setItem("names", JSON.stringify(names));
// }

// function addName() {
//   const value = input.value.trim();
//   if (!value) return;

//   names.push(value);
//   saveToStorage();
//   render();

//   input.value = "";
// }

// function deleteName(index) {
//   names.splice(index, 1);
//   saveToStorage();
//   render();
// }

// addBtn.addEventListener("click", addName);

// input.addEventListener("keydown", function(event) {
//   if (event.key === "Enter") {
//     addName();
//   }
// });

// if (localStorage.getItem("names")) {
//   names = JSON.parse(localStorage.getItem("names"));
// }

// render();



let students = [];

// Elements
const nameInput = document.querySelector("#nameInput");
const ageInput = document.querySelector("#ageInput");
const addBtn = document.querySelector("#addBtn");
const list = document.querySelector("#list");
const searchInput = document.querySelector("#searchInput");

// Save to localStorage
function save() {
  localStorage.setItem("students", JSON.stringify(students));
}

// Load from localStorage
function load() {
  const data = localStorage.getItem("students");
  if (data) students = JSON.parse(data);
}

// Render function with search
function render() {
  list.innerHTML = "";

  const searchText = searchInput.value.toLowerCase();

  students
    .filter(student =>
      student.name.toLowerCase().includes(searchText)
    )
    .forEach((student, index) => {
      const li = document.createElement("li");
      li.textContent = `${student.name} — ${student.age}`;

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        students.splice(index, 1);
        save();
        render();
      });

      li.appendChild(delBtn);
      list.appendChild(li);
    });
}

// Add student
function addStudent() {
  const name = nameInput.value.trim();
  const age = Number(ageInput.value);

  if (!name) return;
  if (!age || age < 1) return;

  students.push({ name: name, age: age });
  save();
  render();

  nameInput.value = "";
  ageInput.value = "";
  nameInput.focus();
}

// Event listeners
addBtn.addEventListener("click", addStudent);

nameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addStudent();
});

ageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addStudent();
});

// Search event
searchInput.addEventListener("input", render);

// Init
load();
render();