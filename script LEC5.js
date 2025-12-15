// let student = {
//     name : "dhoni",
//     age :23,
//     marks: 55.2

// };

// const item = {
//     prince : 100,
//     discound : 50,
//     color :["red", "pink"],
// }

// const post = {
//     username : "dhonikumar",
//     content :"this is my #firstpost",
//     like:150,
//     repost : 5,
//     tag: ["@apnacollege", "@delta"]

// };

// get values/////////////////


// const obj = {
//     1 : "a",
//     2 :"b",
//     true: "c",
//     null : "d",
//     undefined : "e",
// };


// ADD /UPDATE VALUE]//////////////////////

// const student = {
//     name : "dhoni",
//     age : 23,
//     marks : 99.4,
//     city : "bihar",

// };


// NASTED OBJECT//////////////////////

// const classinfo = {
//     dhoni : {
//       grade : "A",
//       city : "bihar",
//     },

//     shweta : {
//         grade : "A+",
//         city : "ayodhya",
//     },
//     harshit : {
//         grade : "o",
//         city : "bihar",
//     }
// };


// ARRAY OF OBJECT//////////////////// 

// const classinfo = [
//     {
//         name: "dhoni",
//         grade : "A",
//         city : "siwan",
//     },
//     {
//         name : "shweta",
//         grade : "A",
//         city : "ayothya",
//     },
//     {
//         name :"harshit",
//         grade : "A",
//         city : "siwan",
//     },
// ];


// MATH OBJECT //////////////

//  let abs= Math.abs(-12);
// console.log(abs);

// let power =Math.pow(2 ,4);
// console.log(power);


//  let floor= Math.floor(5.004444);
// console.log(floor);


//  let ceiling= Math.ceil(6.00000001);
// console.log(ceiling);


//  let random= Math.random();
// console.log(random);



// GUESSING GAME /////////////

const max = prompt("enter the max number")
const random = Math.floor(Math.random()*max) +1 ;
let guess = prompt("guess the number")

while (true) {
    if(guess == "quit") {
        console.log("user quit");
        break;
    }
    if (guess == random) {
        console.log("you are right congrats!! random number was", random);
        break;
        
    }
    // else {
    //     guess = prompt ("your guess was wrong try please try again!!")
    // }
    else if (guess < random){
        guess = prompt(" hint :you guess was too small . plese try again");

    } else {
        guess = prompt(" hint :your guess was too large plese try agian");
    }
}