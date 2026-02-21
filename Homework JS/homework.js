//Task1
// let a=Number(prompt());
// let b=Number(prompt());
// let count=0;
// for(let i=b; i>=a; i--){
//     console.log(i)
// }

//Task2
// let a=Number(prompt());
// count=0;
// for (let i = 1; i <= a; i += 2) {
//     count += i;
// }
// console.log(count);

//Task3
// let a=Number(prompt());
// let b = 0;
// let c = 0;
// for (let i = 1; i <= a; i++) {
//     if (i % 2 === 0) {
//         b++;
//     } else {
//         c++;
//     }
// }
// console.log("Четных чисел:", b);
// console.log("Нечетных чисел:", c);

//Task4
// let a = Number(prompt());
// let i=0;
// while(a<=1000){
//     a*=2;
//     i++;
// }
// console.log("Итоговое число:",a);
// console.log("Количество итераций:",i)

//Task5
// let month = Number(prompt());
// let temp = Number(prompt());

// if (month === 12 || month === 1 || month === 2) {
//     console.log("Зима");
//     if (temp <= -25) {
//         console.log("Холодная зима");
//     }
// } else if (month === 3 || month === 4 || month === 5) {
//     console.log("Весна");
//     if (temp < 15) {
//         console.log("Прохладная Весна");
//     }
// } else if (month === 6 || month === 7 || month === 8) {
//      console.log("Лето");
//     if (temp >= 30) {
//         console.log("Жаркое Лето");
//     }
// } else if (month === 9 || month === 10 || month === 11) {
//     console.log("Осень");
//     if (temp < 0) {
//         console.log("Прохладная осень");
//     }
// } else {
//     console.log("Некорректный номер месяца");
// }