// function myFunction() {
//   console.log("Welcome to my Home!");
//   console.log("We are learning JS:"); 
// }
// myFunction();

// function myMessage(message) {
//   console.log(message); 
// }
// myMessage("I love my self");

// function sum(x, y) {
//   z = x + y;
//   return z;
// }

// let result = sum(3, 7);
// console.log(result);

// const totalSum = (a, b) => {
//   console.log(a+b);
// };

// const multi = (a, b) => {
//   console.log(a * b);
  
// }

// function countVowels(str) {
//   let count = 0;
//   for (const char of str) {
//     if (char === "i" || char === "o" || char === "u" || char === "e" || char ==="a") {
//       count++;
//     }
//   }
//   console.log(count);
  
// }


// let arr = ["Miral", "Dixit", "Bhavin", "Deep", "Meet"];

// arr.forEach((name, idx, arr) => {
//   console.log(idx, name, arr);
// });


// let nums = [2, 3, 4, 5, 6, 7];

// let total = (num) => {
//   console.log(num * num);
// }

// nums.forEach (total);

// let name = "Miral";
// let age = 33;
// let address = "Gujarat";

// console.log(name);
// console.log(age);
// console.log(address);

// let salary = 20000;
// salary= 25000;
// console.log(salary);

// let fullName = "Miral s Patel";
// let myAge = 33;
// let isStudent = false;

// console.log(typeof fullName);
// console.log(typeof myAge);
// console.log(typeof isStudent);

// function message() {
//   console.log("Miral Patel is my name");
// };

// message();

// const country = "India";
// console.log(country);

// function myage() {
//   let age = 33;
//   console.log(age);
  
// }

// myage();


// function myName() {
//   let fname = "Miral";
//   console.log(fname); 
// }

// myName();

// function myCity(city) {
//   console.log(city);
// }
// myCity("navsari");

// function calculate(a, b) {
//   return a+b;
// }
// let total = 30+20;
// console.log(total);

// function salaryCalculator(basicSalary, bonus) {
//   return basicSalary + bonus;
// }

// let totalSalary = salaryCalculator(25000, 5000);
// console.log(totalSalary);

// let multiply = (a, b) => {
//     return a * b;
// }

// console.log(multiply(10, 5));


// let age = 20;
// if (age >= 18) {
//   console.log("Adult");
// } else {
//   console.log("Minor");
// }

// let username = "Miral";
// let password = 12345;

// if (username === "Miral" && password === 12345) {
//   console.log("Login Successful");
// } else {
//   console.log("Invelid Login");
// }

// let marks = 85;

// if (marks >= 90) {
//   console.log("Grade A");
// } else if (marks >= 70) {
//   console.log("Grade B");
// } else if (marks >= 50) {
//   console.log("Grade C");
// } else {
//   console.log("Fail");
// }

// for (let i=1; i<=20; i++){
//   if(i%2 === 0) {
//     console.log(i);
//   }
// }

// for (let i=1; i<=10; i++){
//   let total= 7 * i;
//   console.log(`7 * ${i} = ${total}`);
// }

// let i = 1;
// while (i <= 10) {
//   console.log(`5 * ${i} = ${i * 5} `);
//   i++;
// }

// let i = 1;
// do {
//   console.log(i);
//   i++;
// } while (i<=5);

// for (let i = 1; i <= 10; i++) {
//   if (i === 5 || i === 8) {
//     continue;
//   }
//   console.log(i);
// }


// let friuts = ["Apple", "Mango", "Chiku"];
// for (const fruit of friuts) {
//   console.log(fruit);
// }

// let fName = "Miralspatel";
// for(let myName of fName) {
//   console.log(myName);
// }


// let skills = ["HTML", "CSS", "JavaScript", "Angular"];
// for(let skill of skills) {
//   console.log(skill);
// }


// let student = {
//   Name : "Miral",
//   Age : 33,
//   ismerried : false,
// };
// for (let key in student) {
//   console.log(`${key} : ${student[key]}`);
// }


// let employee = {
//   name: "Rahul",
//   age: 28,
//   department: "IT",
//   salary: 30000
// };

// for (let key in employee) {
//   // console.log(`${key} : ${employee[key]}`);
//   console.log(`My name is ${employee.name} and My age is ${employee.age}.`);
// }


// for (let i = 1; i <= 2; i++) {

//   console.log("Student:", i);

//   for (let j = 1; j <= 3; j++) {
//     console.log("Subject:", j);
//   }

// }


// for (let i = 1; i <= 3; i++) {
//   let result = "";

//   for (let j = 1; j <= 3; j++) {
//     result += i + " ";
//   }

//   console.log(result);
// }


// let colors = ["Red", "Green", "Blue", "Yellow"];

// // colors.shift();
// // console.log(colors);

// console.log(colors.includes("Red"));

// let fruits = ["Apple", "Mango", "Banana", "Orange"];

// console.log(fruits.indexOf("Apple"));
// console.log(fruits.indexOf("Banana"));
// console.log(fruits.indexOf("Orange"));

// let skills = ["HTML", "CSS", "Angular", "Bootstrap"];

// skills.splice(2, 1, "JavaScript");

// console.log(skills);

// let frontend = ["Html", "css", "js"];
// let backend = ["sql", '.net'];

// let fullStack = frontend.concat(backend);
// console.log(fullStack);



let numbers = [2, 4, 6];

let result = numbers.reduce((num) => {
     return num;
    });

console.log(result);


// let student = {
//     name: "Miral",
//     age: 33,
//     course: "JavaScript",
//     city: "Navsari",
//     email: "abc@gmail.com",
// };
// student.course = "Angular";
// delete student.age;
// console.log(student);

// delete employee.salary;

// let student = {
//     name: "Miral",
//     course: "JavaScript",

//     showDetails: function() {
//         console.log(this.name);
//         console.log(this.course);
//     }
// };

// student.showDetails();

// student.name = "Amit";

// student.showDetails();

// let student = {
//     name: "Miral",

//     show: () => {
//         console.log(this.name);
//     }
// };

// student.show();


// function myFunction() {
//     console.log("My functions");
// }
// myFunction();

// function myMessage(msg) {
//     console.log(msg);
// }
// myMessage("My name is Miral");


// function sum(a,b) {
//     c = a + b;
//     return c;
// }

// let val = sum(5, 6);
// console.log(val);


// const multiArrow = (a, b) => {
//     return a*b;
// }
// const val = multiArrow(5,6);
// console.log(val);




// const myName = (name) => {
//     console.log(name);
// }
// console.log("My name is Miral");



// let arr = [1, 2, 3, 4, 5];
// arr.forEach(function myfunction(val) {
//     console.log(val);
//     }
// )
// arr.forEach((val) => {
//     console.log(val);
//     }
// )


// let nums = [4,6,2,5,1];
// nums.forEach((num)=> {
//     console.log(num * num);
// })



// let nums = [1, 2, 6, 4, 5];

// let output = nums.reduce((res, cur) => {
//     return res > cur ? res : cur;
// });
// console.log(output);


// let marks = [97,64,32,49,99,96,86];
// let total = marks.filter((val) => {
//     return val > 90;
// });
// console.log(total);


// let n = 3;
// let arr = [];

// for(i=1; i<=n; i++) {
//     arr[i-1] = i
// }
// console.log(arr);

// let sum = arr.reduce((res, cur) => {
//     return res + cur;
// })
// console.log(sum);

// let fect = arr.reduce((res, cur) => {
//     return res * cur;
// })
// console.log(fect);


// const mul = (a,b) => {
//     s = a*b;
//     return s;
// }
// let val = mul(5,5);
// console.log(val);




