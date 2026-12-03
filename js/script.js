// const profile = {
//     idName : "Miral Patel",
//     isFollow : true,
//     post : 195,
//     follower : 569,
//     following : 4,
//     dec : "Apna Collage",
// };

// console.log(profile);
// console.log(typeof profile["isFollow"]);

// operators
// let a = 10;
// let b = 5;
// console.log("a = ", a,"& b = ", b);

//  console.log("a + b = ", a + b);
//  console.log("a - b =", a - b);
//  console.log("a * b = ", a * b);
//  console.log("a / b = ", a / b);
//  console.log("a % b = ", a % b);
//  console.log("a ** b = ", a ** b);
 
//  a %= 4;
//  console.log("a -= 4 =", a);
 
//  x = 5;
//  y = 2;
//  console.log("x == y", x == y);
//  console.log("x != y", x != y);
 
//  let m = 3;
//  let n = "3";
//  console.log("m === n", m === n);
//  console.log("m !== n", m !== n);
 
//  let l = 6;
//  let s = 5;
//  let cond1 = l>s;
//  let cond2 = l===6;
//  console.log("cond1 && cond2", cond1 && cond2);
//  console.log("cond1 || cond2", cond1 || cond2);
 
//  let age = 18;
//  if (age >= 18) {
//     console.log("you can vote");
//  }
//  if (age < 18) {
//     console.log("you can not vote");
//  }

//  let mode = "light";
//  let color;
//  if (mode === "dark") {
//     color="black";
//  }
//  if (mode === "light") {
//     color="light";
//  }
//  console.log(color);
 
//  let ages = 16;
//  if (ages >= 18) {
//     console.log("Can Vote");
//  } else {
//     console.log("Can not Vote");
//  }

// let node= "black";
// if (node === "red") {
//     console.log("orange");
// } else if (node === "blue") {
//     console.log("sky blue");
// } else {
//     console.log("pink");
// }

// let myage = 16;
// let result = myage >= 18 ? "vote" : "not vote";
// console.log(result);

// let count = prompt("Enter a number");
// if (count % 3 === 0) {
//     console.log(count, "is a multiple of 3");
// } else {
//     console.log(count, "is not a multiple of 3");
// }
// let score = prompt("my grade is");
// let grade;
// if (score >= 90 && score <= 100) {
//     grade = "A";
// } else if (score >= 70 && score <= 89) {
//     grade = "B";
// } else if (score >= 60 && score <= 69) {
//     grade = "C";
// } else if (score >= 50 && score <= 59) {
//     grade = "D";
// } else if (score >= 0 && score <= 49){
//     grade = "F";
// }

// console.log(grade);
// const age = 25;

// switch (age) {
//     case 30:
//         console.log("adult");
//         break;
//     case 25:
//     console.log("not adult");
//     default:
//          console.log("not result");
//         break;
// }

// for (let i=1; i<=5; i++) {
//     console.log(i);
// }

// let count = 5;
// for (i=1; i<=5; i++) {
//     count = count + i;
// }
// console.log(count);

// let m = 1;
// while (m <= 5) {
//     console.log("value =", m);
//     m++;
// }

// let n = 1;
// do {
//     console.log("Miral Patel", n);
//     n++;
// } while (n<=10);

// let str = "MiralPatel";

// for(let i of str) {
//     console.log("number = ", i);    
// }

// let student = {
//     sname: "Miral",
//     age: 33,
//     ispass: true,
// };

// for (let key in student) {
//     console.log("key =", key, " value= ", student[key]);
    
// }





// for(let i=1; i<=100; i++) {
//     if (i%2 !== 0) {
//         console.log("num=", i);
        
//     }
// }

// let gameNum = 15;
// let userNum = prompt("Enter guess the number:");
// while(userNum != gameNum) {
//     userNum = prompt("Enter correct number:");
// }
// console.log("Congratulations enter right number");


// let str = "MiralPatel";
// let length = "Miralpatel";
// console.log(length[0]);
// console.log(str.length);

// let str1=`My name is Miral`;
// console.log(str1.toUpperCase());
// console.log(str1.toLowerCase());
// console.log(str1.trim());



// let obj = {
//     fname : "Miral",
//     age: 33,
// };

// let output = `My name is ${obj.fname} and My age is ${obj.age}.`
// console.log(output);

// console.log("Miral\nPatel\nDon");

// let srt = "Miral Patel";
// console.log(srt.replace("Patel", "Chaudhari"));
// console.log(srt.charAt(0));


// for (let i = 0; i < 5; i+=2) {
//     console.log(i);
// }

// console.log("Hello".charAt(4));

// let num = 15;
// if (num%2===0) {
//     console.log("Even");
// } else {
//     console.log("Odd"); 
// }
// let sum = 0;
// for (let i = 1; i <= 10; i++) {
//     sum=sum+i;
// }
// console.log(sum);

// let word = "javascriptu";
// let count = 0;

// for (let i = 0; i < word.length; i++) {
//     if (word[i] === "a" || word[i] === "e" ||  word[i] === "i" ||  word[i] === "o" ||  word[i] === "u") {
//         count = count + 1;
//     }
// }

// console.log(count);

// let userName = prompt("Enter my ID");
// let idName = "@" + userName + userName.length;
// console.log(idName);

// let marks = [97, 58, 62, 71, 86];
// console.log(marks);
// console.log(marks[3]);
// console.log(marks.length);

// let empName = ["Miral", "Dixit", "bhavin", "Meet", "Darshan", "Pratik", "Suraj"];
// for (let index = 0; index < empName.length; index++) {
//     console.log(empName[index]);   
// }
// console.log(empName.length);

// for (const emp of empName) {
//     // console.log(emp);
//     console.log(emp.toUpperCase());
// }

// let marks = [85, 97, 44, 37, 76, 60];
// let sum = 0;
// for (const val of marks) {
//     sum = sum + val; 
// }
// avg = sum / marks.length;
// console.log(avg);

// let items = [250, 645, 300, 900, 50];
// let i = 0;
// for (let val of items) {
//     // console.log(`value of ${i} = ${val}`);
//     offer = val / 10;
//     items[i] = items[i] - offer;
//     console.log(`final value ${items[i]}`);
    
//     i++;
// }

// for (let i = 0; i < items.length; i++) {
//    let offer = items[i] / 10;
//    items[i] -= offer;    
// }
// console.log(items);

// let fullName = ["Miral", "Sejal", "Bhavin", "Rimple"];
// fullName.push("Dixit", "Anjali", "Meghavi", "Darshan");s
// console.log(fullName);

// fullName.pop();
// console.log(fullName);

// let deleteName = fullName.pop();
// console.log("deleteitem", deleteName);


