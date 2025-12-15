// TRAFIC LIGHT 

// let color = "red";

// // Trafic light System 
// if (color === "red") {
//     console.log("stop!");
    
// }
// if (color==="yelllow") {
//    console.log("slow down");
   
// }
// if (color==="green") {
//     console.log("go");
    
// }

// let size = "XL";
// if (size==="XL") {
//     console.log(250);
    
// }
// else if (size==="L") {
//     console.log("200");
    
// }
// else if (size==="M") {
//     console.log("100");
// }
// else if (size==="S") {
//     console.log("50");
    
// }

// let marks = "45";
// if (marks >=33) {
//     console.log("pass");
//     if (marks >=80){
//         console.log("grade O");
//     }else{
//         console.log("grade A"); 
//     }
// }else {
//     console.log("batter luck next time"); 
// }



// let str ="apple";
// if (str[0] === "a" && str.length > 3){
//     console.log("good string"); 
// }else {
//     console.log("not a good string");
    
// }


// let num = "12";
// if ((num%3===0) && ((num+1 === 15) || (num-1 ===11 ) )) {
//     console.log("safe");
// }else {
//     console.log("unsafe");
    
// }



// let day = 1;

// switch (day) {
//     case 1:
//         console.log("monday");
//         break;
//         case 2:
//             console.log("tuesday");
//             break;
//               case 3:
//                 console.log("wednesday");
//                 break;
//                case 4:
//                 console.log("thursday");
//                 break;
//                   case 4:
//                 console.log("friday");
//                 break;
//                   case 6:
//                 console.log("saturday");
//                 break;
//                   case 7:
//                 console.log("sunday");
//                 break; 
//                 default:
//                     console.log("wrong day");   
// }






// let msg = "hello!";
// console.log(msg.trim().toUpperCase());


// let name = "ApnaCollege";
// console.log(name.slice(4,9));
// console.log(name.indexOf("na"));
// console.log(name.replace("Apna","our"));
// console.log(name.slice(4).replace("l","t"));



// let month = ["january","july","march","august"];
// month.shift();
// month.shift();
// month.unshift("june");
// month.unshift("july");

// console.log(month);



// let month =["january","july","march","august"];
// console.log(month.splice(0 , 2, "july","june"));
// console.log(month);



// let lang =["c","c++","html","javascript","python","java","c#"]

// console.log(lang.push("sql"));

// console.log(lang.reverse());
// console.log(lang.indexOf("javascript"));





// create a nested array to show the following tic-tac to game StaticRange.

// let game = [["x" , null , "o"], [null , "x" , "null"], ["0" , null , "x"]];
// console.log(game);



// lecture 6 ////////////////////////////////////////

//  practice Q1////

// function printpoem () {
//     console.log("Twinkle, twinkle, little star,");
//     console.log("ow I wonder what you are!");
//     console.log("Up above the world so high,");
//    console.log("Like a diamond in the sky.");
//    console.log("Twinkle, twinkle, little star,");
//    console.log("How I wonder what you are!");
   
// }
// printpoem();


// function rolldice() {
// let rand = Math.floor(Math.random() *6) +1;
// console.log(rand);
// }

// rolldice();



// function calcavg (a , b , c) {
//    let avg =(a+b+c) /3;
//    console.log(avg);
   
    
// }
// calcavg(2,3,7);



// function printtable(n) {
//     for(let i =n; i<=n*10; i+=n){
//         console.log(i);
        
//     }
// }

// printtable(50);


// practice Q5//////

// function getsum (n){
//     let sum = 0; 
//     for(let i=1; i<=n; i++){
//         sum=sum+1
//     }
// }
// getsum(5);


// practice 6 ///////////

// let str = ["hi","hello","bye","!"];
// function concat (str) {
//    let result = "";
//     for (let i = 0; i<str.length; i++) {
//         result += str[i]
//     }
//     return result;

// }


// let greet = "hello";
// function changeGreet () {
//     let greet = "nasmate";
//     console.log(greet);
//     function innerGreet () {
//         console.log(greet);
        
//     }
//     innerGreet();
// }
// console.log(greet);
// changeGreet();




// // practice Q 7///////////////////////

// const square = (n) =>n *n;

// console.log(square(4 ));


// let id = setInterval (() => {
//     console.log("hello world"); 
// },2000);

// setTimeout (()=> {
//     clearInterval (id);
//     console.log("stop hello world");
    
// },10000);


// PRACTICE Q LECTURE 8////////

// let nums = [10, 20, 30, 40, ];
// let ans = nums.every( (el) =>  el % 10 == 0 );
// console.log(ans);

// // Q2

// let arr = [1, 2, 3, 4, 5, 7, 5, 8, 9];

// let min = -1;
// for (let i = 0; i <arr.length; i++) {
//     if (min > arr[i]) {
//         min = arr[i];
//     }
// }
// console.log(min);

// function getMin (arr) {
//      min = arr.reduce((min, el) => {
//     if (min < el) {
//         return min;
//     } else {
//         return el;
//     }
// });
// return min;

// }

// let arr = [1, 2, 3, 4, 5, 7, 5, 8, 9];

//  console.log(min);
 


// // LECTURE Q 9 ///////

// let para1 = document.createElement("p");
// para1.innerText = "hey i'm red !";
// document.querySelector("body").append(para1);

// para1.classList.add("red");



