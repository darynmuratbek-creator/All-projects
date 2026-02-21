/*let a = Number(prompt());
let b = Number(prompt());
let c = Number(prompt());
console.log((b**2 - 4*a*c)**1/2);*/

/*const x = Number(prompt());
const y = Number(prompt());
console.log(x > y);*/

/*let x = Number(prompt());
if(x>0){
    console.log("Положительное")
}*/

/*let x = Number(prompt());
if (x>=100 && x<1000){
    console.log("Трехзначное")
};*/

/*let x = Number(prompt());
if (x>=1000);{
    console.log(x-x*10/100);
    console.log("Спасибо за покупку")
}
if (x<1000);{
    console.log("Спасибо за покупку")
}*/

/*let x = Number(prompt());
if (x>0){
    console.log("Положительное");
} else if (x<0) {
    console.log("Отрицательное");
} else {
    console.log("Не положительное и не отрицательное");
}*/

/*let x = Number(prompt());
if (x>=84){
    console.log("Отлично")
}
else if (x>=64){
    console.log("Хорошо")
}
else{
    console.log("Учись")
}*/

/*let x = Number(prompt());
if (x>=0 && x<=11){
    console.log("Доброе утро")
}
else if(x>=12 && x<=17){
    console.log("Добрый день")
}
else if(x>=18 && x<=23){
    console.log("Добрый вечер")
}*/

/*let grade = Number(prompt())
let admission = (grade >=50) ? "Допущен" : "Не допущен";
console.log("Допуск на экзамен:" + admission);*/

/*let x = Number(prompt());
let abc = (x>=18) ? "Доступ разрешен" : "Доступ запрещен";
console.log(abc)*/

/*let x = Number(prompt());
let aaa = (x<=5) ? "200 рублей" : "350 рублей";
console.log("Стоимость доставки:", aaa)*/


/*let x = Number(prompt("Вес"));
let stat = prompt("Статус доставки")
if(x<=5){
    if(stat === 'express'){
        console.log("1000 рублей");
    }
    else if(stat === 'basic'){
        console.log("500 рублей");
    }
    else{
        console.log("Некорректный статус доставки")
    }
}
if(x>5){
    if(stat === 'express'){
        console.log("1500 рублей");
    }
    else if(stat === 'basic'){
        console.log("800 рублей");
    }
    else{
        console.log("Некорректный статус доставки")
    }
}*/


/*const n = Number(prompt());
let i=1
while(i<=n){
    console.log(i);
    i++;
}*/

/*const n = Number(prompt());
let i = 1;
while (i<=10){
    console.log(n*i);
    i++;
}*/

/*let n = Number(prompt());
let i = 1;
let a = 0;
while (a < n){
  i = i * 2;
  a++;
}
console.log(i);*/

/*let n = Number(prompt("Введите целое число:"));
for(let i = 2; i <= n; i +=2 ) {
    console.log(i);
}*/


/*let start = Number(prompt("Enter start number:"));
let end = Number(prompt("Enter end number:"));
let sum = 0;
for (let i = start; i <= end; i++){
    sum += i;
}
console.log(sum);*/

/*for (let i = 0; i < 61; i++) {
    console.log("поехали");
}*/

/*function calculateSum(){
    let sum = 0;
    for (let i = 1; i<=5; i++){
        sum +=i;
    }
    console.log(sum);
}*/

/*function square() {
    let number = Number(prompt("Enter a number:"));
    let square = number * number;
    console.log(square);
}
square();*/

/*let name = prompt("Введите имя:");
let age = prompt("Введите возраст:");

function person(name, age) {
    console.log("Привет, " + name + ". Тебе " + age + " лет.");
}
person(name, age);*/

/*let x = Number(prompt());
let y = Number(prompt());
function more(x, y){
    if (x>y){
        console.log(x + " больше, чем " + y)
    }
    else if (y>x){
        console.log(y + " больше, чем "+ x);
    }
    else{
        console.log("Числа равны");
    }
}
more(x, y);*/

/*let a = Number(prompt());
let b = Number(prompt());
let c = Number(prompt());
let d = Number(prompt());
function compareAndPrintMax(a, b, c, d){
    let max = Math.max(a, b, c, d);
    console.log(max);
}
compareAndPrintMax(a, b, c, d);*/

/*let num1 = Number(prompt("Первое число:"));
let num2 = Number(prompt("Второе число:"));
let operator = prompt("Операция (+, -, *, /):");

function calculate(a, b, op) {
    if (op === "+") {
        console.log(a + b);
    } 
    else if (op === "-") {
        console.log(a - b);
    } 
    else if (op === "*") {
        console.log(a * b);
    } 
    else if (op === "/") {
        console.log(a / b);
    } 
    else {
        console.log("Неверный оператор");
    }
}
calculate(num1, num2, operator);*/


/*let a = Number(prompt("Первое число:"));
let b = Number(prompt("Второе число:"));
let c = Number(prompt("Третье число:"));
function average(a, b, c) {
    return (a + b + c) / 3;
}
let avg = average(a, b, c);
console.log(avg * 2);*/


/*
function checkTriangleExistence(a, b, c) {
    if (a < b + c && b < a + c && c < a + b) {
        return "Треугольник существует";
    } else {
        return "Треугольник не существует";
    }
}
let a = Number(prompt());
let b = Number(prompt());
let c = Number(prompt());
let result = checkTriangleExistence(a, b, c);
console.log(result);
 */


/*let a = prompt();
let b = prompt();
let name = {
    a,
    b,
};
console.log (name.a, name.b);*/


/*let a = prompt();
let avg = Number(prompt());
let info = {
    a,
    avg,
};
console.log("Специальность студента:", info.a);
console.log("Средний балл студента:", info.avg);*/


/*let place = prompt("Место назначение");
let date = prompt("Дата начала путешествия");
let day = prompt("Длительность путешествия");
let trip = {
    place,
    date,
    day,
};
console.log(trip.date, "вы отправляетесь в", trip.place, "на", trip.day, "дней");*/


/*let catalogue = {
    magazine:5
};
delete catalogue.magazine;
catalogue.occupation = Number(prompt());
console.log(catalogue.occupation);*/

/*let catalogue = {
  magazine: 5
};
let a = Number(prompt());
if (a >= 10 && a <= 50) {
  catalogue.magazine = a;
  console.log(catalogue.magazine);
} else {
  console.log("Введите число в диапазоне от 10 до 50 включительно");
}*/


/*let method = {
    num1: Number(prompt()),
    num2: Number(prompt()),
}
console.log(method.num1 % method.num2);*/

/*let balance ={
    sum: +prompt(),
}
console.log("Ваш текущий баланс:", balance.sum, "долларов");*/

/*
 console.log("Да?\nАлё!\nДа да?\nНу как там с \"деньгами\"?\nА?\nКак с \"деньгами\"-то там?\nЧё с \"деньгами\"?\nЧё?");
 */


/*const person = {
  name: prompt(),
  age: Number(prompt())
};
console.log('Имя: ${person.name}, Возраст: ${person.age} лет');*/


/*const budget = {
  income: Number(prompt()),
  expenses: Number(prompt()),
  calculateProfit() {
    const profit = this.income - this.expenses;

    if (profit > 0) {
        console.log('Ваша прибыль составляет ${profit} рублей');
    } else if (profit === 0) {
        console.log('Вы отработали в ноль');
    } else {
        console.log('Вы ушли в минус на ${Math.abs(profit)} рублей');
    }
  }
};
budget.calculateProfit();*/


/*const str = prompt();
if (str.length < 5) {
  console.log(str + "!");
} else {
  console.log(str + "?");
}*/

/*const str = prompt().toLowerCase();

for (let i = 0; i < str.length; i++) {
  console.log(str[i]);
}*/


/*const str = prompt();
if (str.length < 2) {
  console.log("Введенная строка слишком короткая");
} else {
  console.log(str.slice(-2));
}*/


/*const value = prompt();
if (isNaN(value) || value === "") {
  console.log("Вы ввели не число");
} else {
  console.log("Вы ввели число");
}*/


/* const input = prompt();
const age = Number(input);
if (input === "" || isNaN(age)) {
  console.log("Ошибка: Введите ваш возраст");
} else if (age < 18 || age > 65) {
  console.log("Доступ запрещен");
} else {
  console.log("Доступ разрешен");
}*/


/*let str = prompt();
for (let i = 0; i < str.length; i++) {
    console.log(str[i].toLowerCase());
}*/


/*let str = prompt("Введите строку:");
if (str.length < 2) {
    console.log("Введенная строка слишком коротка");
} 
else {
    for (let i = str.length - 2; i < str.length; i++) {
        console.log(str[i]);
    }
}*/


/*const value = prompt();
if (isNaN(value) || value === "") {
  console.log("Вы ввели не число");
} else {
  console.log("Вы ввели число");
}*/


/*
const input = prompt();
const age = Number(input);
if (input === "" || isNaN(age)) {
  console.log("Ошибка: Введите ваш возраст");
} 
else if (age < 18 || age > 65) {
  console.log("Доступ запрещен");
} 
else {
  console.log("Доступ разрешен");
}*/



/*let users = [];
let name1 = prompt("");
let name2 = prompt("");
users.push(name1, name2);
console.log(users);*/



/*let users = [];
for (let i = 1; i <= 3; i++) {
    let name = prompt({i});
    users.push(name);
}
console.log(users[0],'и', users[2]);*/


/*const n = Number(prompt());
const all = [];
for(let i = 0; i<n; i++){
    const element = prompt();
    all.unshift(element);
}
console.log(all);*/


/*let n = parseInt(prompt());
let userArray = [];
let lengths = [];
for (let i = 0; i < n; i++) {
    let element = prompt();
    userArray.push(element);
}
for (let item of userArray) {
    lengths.push(item.length);
}
console.log(lengths);*/


/*const fruitsArray = "яблоко банан груша киви"
const fruitsString = fruitsArray.split(" ");
console.log(fruitsString);*/



/*const days = [
  "Понедельник","Вторник","Среда",
  "Четверг","Пятница","Суббота","Воскресенье"
];
const people = [
  { id: 1, name: "Иван", age: 30 },
  { id: 2, name: "Мария", age: 25 },
  { id: 3, name: "Алексей", age: 35 },
  { id: 4, name: "Елена", age: 28 }
];
const months = [
  "Январь","Февраль","Март","Апрель",
  "Май","Июнь","Июль","Август",
  "Сентябрь","Октябрь","Ноябрь","Декабрь"
];
const output = days.concat(people, months);
console.log(output);*/


/*const input = prompt("");
const arr = input.split(", ");
console.log(arr);*/


/*let a = prompt("Введите данные через запятую и пробел");
let array = a.split(", ").map(item => {
    let num = Number(item);
    if (!isNaN(num)) {
        return num;
    } else {
        return `"${item}"`;
    }
}); 
console.log(array.join(", "));*/



// let numbers=[];
// let a=Number(prompt());
// let b=Number(prompt());
// let c=Number(prompt());
// numbers.push(a);
// numbers.push(b);
// numbers.push(c);
// console.log(numbers);

// let a=prompt();
// console.log(a.toUpperCase());

// let number=[];
// number[0]=prompt();
// number[1]=prompt();
// number[2]=prompt();
// number[3]=prompt();
// number[4]=prompt();
// console.log(number[4]);

// let arr = [];
// let even = [];

// for (let i = 0; i < 4; i++) {
//   arr.push(Number(prompt()));
// }

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] % 2 === 0) {
//     even.push(arr[i]);
//   }
// }

// console.log(even);


// let a=[];
// let b=prompt();
// let c=prompt();
// let d=prompt();
// a.push(b,c,d);
// console.log(a.reverse());

// let a=prompt();
// console.log(a[0].toLowerCase());

// let a=[];
// let a1=Number(prompt());
// let a2=Number(prompt());
// let a3=Number(prompt());
// a.push(a1,a2,a3);
// console.log(a1+a2+a3)

// let a=Number(prompt());
// if (a>0){
//     console.log("positive");
// }
// else if (a<0){
//     console.log("negative");
// }
// else{
//     console.log("zero")
// }

// let a=Number(prompt());
// if (a%5===0){
//     console.log("yes");
// }
// else{
//     console.log("no")
// }

// let a=Number(prompt());
// let i = 1;
// for (let i=1; i<=10;i++){
// console.log(a*i);}

// let quantity = prompt(); 
// let numbers = quantity.split(','); 
// let result = 0;
// for (let number of numbers) {
//     let num = +number;
//     if (num < 0) {
//         result++;
//     }
// }
// console.log(result);

// let a=prompt();
// if(a.length>=6){
//     console.log("strong");
// }
// else{
//     console.log("weak")
// }

// let input = prompt("Введите строки через запятую или с новой строки:");
// let lines = input.split(/\s*,\s*|\n/);

// for (let line of lines) {
//   let result = "";
//   for (let i = 0; i < line.length; i += 2) {
//     result += line[i];
//   }
//   console.log(result);
// }

// let word=prompt();
// function countVowels(str){
//     vowels='aeiouAEIOU'
//     result=0
//     for (let i of str){
//         if (vowels.includes(i)){
//             result++;
//         }
//     }
//     return result
// }
// console.log(countVowels(word));


/*const dates = ["25.10.1917", "22.06.1941", "09.05.1945", "26.12.1991"];
const years = dates.map(function(date){
  const parts = date.split(".");
  return parts[2];
})
console.log(years.join(", "));*/


/*const capitals = [];
const n = +prompt();
for (let i = 0; i < n; i++) capitals.push(prompt());
const result = capitals.filter(c => c.startsWith("А"));
console.log(result);*/



/*const input = prompt().split(" ");
let result;
if (input.includes("Андорра-Ла-Велла")) {
  result = input.filter(city => city.endsWith("а"));
} else {
  result = input.filter(city => city.endsWith("н"));
}
console.log(result);*/


/*
let input = prompt();
let arr = input.split(" ");
let result = arr.map(word => word.toUpperCase());
console.log(result);
*/


/*
let input = prompt();
let names = input.split(", ");
let result = names.map(name => "Пока, " + name);
console.log(result);
*/


/*
let cities = prompt().split(" ");
let city = prompt();
if (!cities.includes(city)) {
  console.log("Такого города нет в списке");
} else {
  let letter = city[0];
  let result = cities.filter(c => c[0] === letter);
  console.log(
    `Города, начинающиеся с буквы "${letter}": ${result.join(", ")}`
  );
}*/


/*const prices = [1000, 2500, 5000];
const result = prices.map(price => "Цена: " + price + " тг");
console.log(result);*/


/*const numbers = [-5, 10, 0, 8, -21];
const positiveNumbers = numbers.filter(num => num > 0);
console.log(positiveNumbers);*/


/*const students = ["Алия", "Диас", "Айша", "Нуржан"];
const allowed = ["Айша", "Диас"];
const result = students.filter(student => allowed.includes(student));
console.log(result);*/



/*const words = ["яблоко", "банан", "груша"];
const numbered = words.map((word, index) => `${index + 1}. ${word}`);
console.log(numbered);*/



/*const numbers = [10, 20, 30, 40];
const avg = numbers.reduce((a,b)=>a+b)/numbers.length;
const result = numbers.filter(n => n > avg);
console.log(result);*/



/*const numbers = [1, 2, 3, 4, 5];
const result = numbers.map(n => n % 2 === 0 ? "even" : "odd");
console.log(result);*/


/*const prices = [1000, 2000, 3000];
const pricesWithVat = prices.map(p => p * 1.12);
console.log(pricesWithVat);*/


/*const words = ["мир", "программа", "код", "алгоритм"];
const result = words.filter(word => !word.includes("а"));
console.log(result);*/


/*const users = ["user1", "admin", "guest"];
if (users.includes("admin")) {
  console.log("Запрещённое слово есть");
} else {
  console.log("Запрещённого слова нет");
}*/


/*let celsius = +prompt();
let fahrenheit = celsius * 9 / 5 + 32;
console.log(celsius + "C = " + fahrenheit + "F");*/



/*const names = ["алия", "диас", "нуржан", "айша"];
const result = names
  .filter(name => name.length > 4)
  .map(name => name[0].toUpperCase() + name.slice(1));
console.log(result);*/



/*226
const a = Number(prompt());
const b = Number(prompt());
console.log(a > b ? a : b);*/


/*227
const num = +prompt();
if (num % 3 === 0 && num % 5 === 0) {
  console.log("FizzBuzz");
} else if (num % 3 === 0) {
  console.log("Fizz");
} else if (num % 5 === 0) {
  console.log("Buzz");
} else {
  console.log(num);
}*/


/*228
let login = prompt();
let password = prompt();
if (login === "admin" && password === "1234") {
  console.log("Welcome admin");
} else if (login === "user" && password === "0000") {
  console.log("Welcome user");
} else {
  console.log("Access denied");
}*/



/*229
const input = prompt();
const count = input.split(" ").filter(Boolean).length;
console.log(count);*/



/*230
 const numbers = [5, -3, 10, -1, 8];
const positiveNumbers = numbers.filter(num => num >= 0);
const sum = positiveNumbers.reduce((total, num) => total + num, 0);
console.log(sum);
 */


/*231
const year = +prompt();
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
  console.log(year + " — високосный год");
} else {
  console.log(year + " — не високосный год");
}*/


/*232
const a = +prompt();
const b = +prompt();
const c = +prompt();
if (a + b > c && a + c > b && b + c > a) {
  console.log("Треугольник можно построить");
} else {
  console.log("Треугольник построить нельзя");
}*/



/* 233
let n = +prompt()
let sum = 0;
while (n > 0) {
  sum += n % 10;
  n = (n - n % 10) / 10;
}
console.log(sum);*/



/* 234
const numbers = [14, 2, 7, 2, 4, 91];
const result = Array.from(new Set(numbers)).sort((a, b) => a - b);
console.log(result);*/


/* 236
const arr = ["js", '', "html", " ", "css", "react"];
const result = [];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] !== "" && arr[i].length >= 3 && arr[i] !== " ") {
    result.push(arr[i]);
  }
}
console.log(result);*/



// 237
/*let text = prompt();
let result = "";
for (let i = 0; i < text.length; i++) {
  if (i % 2 === 1) {
    result += "*";
  } else {
    result += text[i];
  }
}
console.log(result);*/