// dom event

// let btn = document.querySelector("button");
// console.dir(btn);
// // btn.onclick = function () {
// //     console.log("button was clicked");
    
// // };

// function sayHello() {
//     alert("hello!");
// }
// btn.onclick = sayHello;



// let btns = document.querySelectorAll("button");
// for (btn of btns) {
//     btn.onclick = sayHello;
//     btn.onclick = sayName;
// }

// function sayHello (){
//     alert("hello!");
// }

// function sayName () {
//     alert("dhoni kumar");
    
// }


// EVENT LISTENER //////////////

// let btns = document.querySelectorAll("button");
// for (btn of btns) {

//     // btn.addEventListener("click", sayHello); 
//     // btn.addEventListener("click",sayName);
//     btn.addEventListener("dblclick",function (){
//         console.log("you double clicked");
        
//     });
// }

// function sayHello (){
//     alert("hello!");
// }

// function sayName () {
//     alert("dhoni kumar");
    
// }


// ACTIVITY ////////////////////////////////////////////

// let btn = document.querySelector("button");

// btn.addEventListener("click", function () {
//     let h3 = document.querySelector("h3");
//     let randomColor = getRandomColor();
//     h3.innerText = randomColor;

//     let div = document.querySelector("div");
//     div.style.background = randomColor;

//     console.log("color updated");
    
    
// });

// function getRandomColor() {
//     let red = Math.floor(Math.random()*255);
//     let green = Math.floor(Math.random()*255);
//     let blue= Math.floor(Math.random()*255);

//     let color = `rgb(${red},${green}, ${blue})`;
//     return color;
// };



// let p = document.querySelector("p");

// p.addEventListener("click", function () {
//     console.log("para was clicked");
    
// });

// let box = document.querySelector(".box");

// box.addEventListener("mouseenter" , function() {
//     console.log("mouse inside box");
    
// });


// let btn = document.querySelector("button");
// let p = document.querySelector("p");
// let h1 = document.querySelector("h1");
// let h3 = document.querySelector("h3");

// function changeColor () {
//     console.log(this.innerText);
//     this.style.backgroundColor = "blue";
    
// }

// btn.addEventListener("click", changeColor);
// p.addEventListener("click", changeColor)
// h1.addEventListener("click", changeColor)
// h3.addEventListener("click", changeColor)



// let btn = document.querySelector("button");

// btn.addEventListener("click", function (addEventListener) {
//     console.log(event);
//     console.log("button clicked");
    
    
// });



//   KEY BORD////////////////////////////////////////////////

// let dblbtn = document.querySelector("button");

// dblbtn.addEventListener("dblclick", function (event) {
//     console.log(event);
//     console.log("button clicked");
    
    
// });


// let inp = document.querySelector("input");
// inp.addEventListener("keydown", function () {
//     console.log("key was presses");

// });

// GAME

// let inp = document.querySelector("input");
// inp.addEventListener("keydown", function () {
//     console.log("code =", event.code);
//     if (event.code== "ArrowUp") {
//         console.log("character moves forward");
//     }else if (event.code== "ArrowDown") {
//         console.log("character moves backward"); 
//     } else if (event.code== "ArrowLeft") {
//         console.log("character moves left");
//     } else if (event.code== "ArrowRight") {
//         console.log("character moves right");
//     }
    // });



    // FORM EVENTS 

// let form = document.querySelector("form");
// form.addEventListener("submit", function (event) {
//     event.preventDefault();
// alert ("form submitted")
// });


// EXTRACTING FORM DATA

// let form = document.querySelector("form");
// form.addEventListener("submit", function (event) {
//     event.preventDefault();
//     console.dir(form);


//     let user = this.elements[0];
//     let pass = this.elements[1];
//     console.log(user.value);
//     console.log(pass.value);

//     alert(`Hi ${user.value}, your password is set to ${pass.value}`);
    

//     // let user = document.querySelector("#user");
//     // let pass = document.querySelector("#pass");
//     // console.log(user.value);
//     // console.log(pass.value);

//     // alert(`Hi ${user.value}, your password is set to ${pass.value}`);
    
    
  
// });


// MORE EVENTS ////////////////////

// let form = document.querySelector("form");
// form.addEventListener("submit",function (event) {
//     event.preventDefault
// });
// let user = document.querySelector("#user");
// user.addEventListener("change", function () {
//     console.log("change event");
//     console.log("final value=",this .value);
// })

// user.addEventListener("input", function () {
//     console.log("input cahmged");
//     console.log("final value=", this.value); 
// });\


let inp = document.querySelector("#text");
let p = document.querySelector("P");
inp.addEventListener("input", function () {
    console.log(inp.value);
    p.innerText = inp.value
    
});




