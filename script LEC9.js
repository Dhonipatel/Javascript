// getElementById

// document.getElementById("description");
// console.dir(document.getElementById("description"));

// getElementsClassName

// let smallImges = document.getElementsByClassName("oldImg");

// for (let i=0; i<smallImges.length; i++){
//     smallImges[i].src ="assets/spiderman_img.png";
//     console.log(`value of image no ${i} is changed.`);
    
// }

// query selecter///////////////

// console.dir(document.querySelectorAll("p"));
// console.dir(document.querySelector("#description"));
// console.dir(document.querySelector(".oldImg"));

// console.dir(document.querySelectorAll("div a"));

// using properties & method

// let heading = document.querySelector('h1');
// console.dir(heading.innerHTML= <u>${heading.innerText}</u>);



// // MANIPULATING ATTRIBUTE

// let img = document.querySelector('img');
// console.dir(img.getAttribute('id'));
// console.dir(setAttribute('id', 'spiderman'));


// console.dir(img.setAttribute('src',"assets/creation_3.jpeg"));


// MANIPULATING Style

// let links = document.querySelectorAll(".box a");

// for (link of links) {
//     link.style.color = "green";
// }

// for(let i= 0; i<link.length; i++) {
//     link[i].computedStyleMap.color = "grenn";
// } 
 

// let heading = document.querySelector('h1');
// heading.style.color ='green';
// heading.style.background ='red'
// console.dir('h1');
// console.dir('background');


// MANIPULATING STYLE 

// let heading = document.querySelector('h1');
// heading.classList
// heading.classList.add("underline");
// heading.classList.add("green");

// heading.classList.remove("green");

// heading.classList.contains("green")

// heading.classList.toggle("greem");

// console.dir("heading");


// let img = document.querySelector('img');
// img.previousElementSibling;
// img.previousElementSibling.style;
// img.previousElementSibling.style.color="green";
// console.dir("img");



// ADDING ELEMENT

// code use console

// document.createElement('p');
// let nweP = document.createElement('p');
// // console.dir("nweP");
// nweP.innerText = "hi i am a newP";
// // console.dir("newP");
// let body = document.querySelector('bady');
// body.appendChild(newP);
// console.dir("newP");

// let btn = document.createElement('button');
// // console.dir('btn');
// btn.innerText="click me";
// box.appendChild(btn);
// console.dir("btn");

// newP.append ("this is new newp");
// newP.append(btn);
// newP.append("do not click this button")

// box.prepand(newP);

// REMOVING ELEMENT

// body.removeChild(btn);
// <button>new botton!!</button>
// body.removeChild(btn)
// p.insertAdjacentElement('afterend',btn);
// <button>NEW BUTTON</button>
// body.remove();


// PPRACTICE QUESTION//////////////


let para = document.createElement("p");
para1.innerText = "hey i'm red !";
document.querySelector("bady").append(para1);
para.classList.add("red");





