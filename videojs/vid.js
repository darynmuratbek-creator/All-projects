
/*72
const X = Number(prompt());
let evenCount = 0;
let oddCount = 0;
for (let i = 1; i <= X; i++) {
  if (i % 2 === 0) {
    evenCount++;
  } else {
    oddCount++;
  }
}
console.log(`Количество четных чисел: ${evenCount}`);
console.log(`Количество нечетных чисел: ${oddCount}`);*/



/* 83
const a = Number(prompt());
const b = Number(prompt());
const operator = prompt();
function calculate(x, y, op) {
  if (op === "+") {
    console.log(x + y);
  } else if (op === "-") {
    console.log(x - y);
  } else if (op === "*") {
    console.log(x * y);
  } else if (op === "/") {
    console.log(x / y);
  } else {
    console.log("Неверный оператор");
  }
}
calculate(a, b, operator);
*/


/* 159
let n = Number(prompt());
if (n < 0) n = -n;
let i = 0;
while (i * i < n) {
  i++;
}
console.log(`Квадратный корень из ${n} равен ${i}`);*/