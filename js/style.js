// let output = document.getElementById("heading");
// console.log(output);
// console.dir(output);

// let className = document.getElementsByClassName("topview");
// console.log(className);
// console.dir(className);

// let tagName = document.getElementsByTagName("p");
// console.log(tagName);
// console.dir(tagName);


// let prargraph = document.querySelector("p");
// console.dir(prargraph);

// let allEle = document.querySelectorAll("p");
// console.dir(allEle);

// let headele = document.querySelector("#heading");
// console.dir(headele);
// let headall = document.querySelectorAll(".sub-head");
// console.dir(headall);

// let div1 = document.querySelector("h4");
// console.dir(div1);
// let div2 = document.querySelector("h5");
// console.dir(div2);

// let heading = document.querySelector("h2");

// console.dir(heading);

// heading.innerText = heading.innerText + " From Apna Collage student!";

let divs = document.querySelectorAll(".box");
console.dir(divs[0]);
divs[0].innerText = "My name is miral";

let idx = 1;
for (let div of divs) {
    div.innerText = `new value ${idx}`;
    idx++;
}