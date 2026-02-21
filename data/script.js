/*const message = document.getElementById("message");
const btn = document.getElementById("btn");
const StyleBtn= document.getElementById("StyleBtn");
const toggleBtn = document.getElementById("toggleBtn")

btn.addEventListener("click", () =>{
    message.textContent = "Hello! You clicked the button";
});

StyleBtn.addEventListener("click", () => {
  message.style.color="white";
  message.style.background="black";
  message.style.padding="10px";
});

message.style.fontSize="32px";
message.style.border="2px solid darkblue"
message.style.marginRight="20px"

toggleBtn.addEventListener("click", () => {
    if (message.style.display === "none"){
        message.style.display = "block";
    } else {
        message.style.display = "none";
    }
});

const title = document.getElementById("title");
const changeBtn = document.getElementById("changeBtn");
changeBtn.addEventListener("click", () => {
    title.textContent = "Hello Erke! How are you?";
    title.style.color = "white";
    title.style.backgroundColor = "darkblue";
    title.style.padding = "10px"
    title.style.border = "2px solid black"
    title.style.fontSize = "30px"
    title.style.textAlign="center"
});
*/

/*const text = document.getElementById("text");
const btn1 = document.getElementById("btn1")
btn1.addEventListener("click" , () => {
    text.classList.toggle("hidden")
})*/


/*const text2 = document.getElementById("text2");
const sizeBtn2 = document.getElementById("sizeBtn2");
sizeBtn2.addEventListener("click", () => {
    text2.classList.toggle("big");
})*/


/*const themeBtn = document.getElementById("themeBtn")
themeBtn.addEventListener("click" , () => {
    document.body.classList.toggle("dark")
})*/


/*const text3 = document.getElementById("text3");
const btn3 = document.getElementById("btn3");

btn3.addEventListener("click" , () => {
    text3.classList.toggle("off");
    text3.textContent = "STATUS: ON";
});*/


// 29.01

/*const nameInput = document.getElementById("name");
const btn = document.getElementById("btn");
const result = document.getElementById("result");
btn.addEventListener("click", () => {
    result.textContent = nameInput.value;
});*/


/*const username = document.getElementById("username");
const greetbtn = document.getElementById("greetbtn");
const message = document.getElementById("message");
greetBtn.addEventListener("click" , () => {
    message.textContent = "Hello," + username.value + "!"; 
}); */


/*const input = document.getElementById("text");
const btn = document.getElementById("btn");
const output = document.getElementById("output");
btn.addEventListener("click" , () => {
    output.textContent = input.value;
    input.value = "";
});*/


/*const liveInput = document.getElementById("liveInput");
const preview = document.getElementById("preview")
liveInput.addEventListener("input" , () => {
    preview.textContent = liveInput.value;
})*/


/*const text = document.getElementById("text")
const count = document.getElementById("count")
text.addEventListener("input", () => {
    count.textContent = text.value.length;
}); */


/*const input = document.getElementById("input");
const btn = document.getElementById("btn");
input.addEventListener("input" , () => {
    if (input.value === ""){
        btn.disabled = true;
    } else {
        btn.disabled = false;
    }
});*/


/*const numInput = document.getElementById("numInput");
const btn = document.getElementById("btn");
const result = document.getElementById("result");
btn.addEventListener("click" , () => {
    result.textContent = Number (numInput.value)*2;
});*/


/*const form = document.getElementById("myForm")
const nameInput = document.getElementById("name")
const result = document.getElementById("result")
form.addEventListener("submit",() => {
    event.preventDefault();
    result.textContent = nameInput.value;
});*/


/*const form = document.getElementById("form")
const nameInput = document.getElementById("name")
const result = document.getElementById("result")
form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (nameInput.value === ""){
        message.textContent = "Name is reguired"
    } else {
        message.textContent = "Form submitted"
    }
});*/


/*const form = document.getElementById("form")
const nameInput = document.getElementById("name")
const ageInput = document.getElementById("age")
const result = document.getElementById("result")
form.addEventListener("submit", (e) => {
    e.preventDefault();
    result.textContent=
    "Name: " + nameInput.value + ", Age: " + ageInput.value;
});*/


/*const form = document.getElementById("form")
const input = document.getElementById("input")
const result = document.getElementById("result")
form.addEventListener("submit" ,(e) => {
    e.preventDefault();
    result.textContent = "Submit: " + input.value;
})
btn.addEventListener("click", () => {
    console.log("Button clicked")
});*/


/*const agree = document.getElementById("agree")
const result = document.getElementById("result")
agree.addEventListener("change" , () => {
    result.textContent = agree.checked;
});*/


/*const male = document.getElementById("male");
const female = document.getElementById("female");
const btn = document.getElementById("btn");
const result = document.getElementById("result");
btn.addEventListener("click" , () => {
    if(male.checked){
        result.textContent = male.value
    } else {
        result.textContent = female.value
    }
});*/


/*const city = document.getElementById("city");
const result = document.getElementById("result");

city.addEventListener("change", () => {
  result.textContent = city.value;
});*/


/* 1 const agree = document.getElementById("agree");
const result = document.getElementById("result");
agree.addEventListener("change", () => {
  if (agree.checked) {
    result.textContent = "Thank you for agreeing";
  } else {
    result.textContent = "";
  }
});*/


/* 3 const city = document.getElementById("city"); 
const result = document.getElementById("result"); 
city.addEventListener("change", () => { 
  if (city.value === "") { 
    result.textContent = "Please select a city";
  } else { 
    result.textContent = city.value;
  }
});*/


/* 2 const radios = document.querySelectorAll('input[name="gender"]');
const result = document.getElementById("result");
radios.forEach(radio => {
  radio.addEventListener("change", () => {
    result.textContent = radio.value;
  });
});*/

const item = document.querySelector(".item");
item.textContent = "Changed";


/*const box = document.querySelector("#box");
const btn = document.querySelector("#btn");

btn.addEventListener("click", () =>{
    box.classList.add("highlight");
});*/

const box = document.querySelector("#box");
const btn = document.querySelector("#btn");

btn.addEventListener("click", () =>{
    box.classList.remove("highlight");
});