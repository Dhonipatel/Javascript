//  CALL STACK //////////////////////////

// function hello () {
//     console.log("inside hello fnx");
//     console.log("hello");
// }

// function demo () {
//     console.log("calling hello fnx");
//     hello();
// }

// console.log("calling demo fnx");
// demo();
// console.log("done, bye");


// VISUALIZING THE CALL STACK


// function one() {
//     return 1;
// }
// function two () {
//     return one() + one();

// }
// function three () {
//     let ans = two () +one();
//     console.log(ans);
    
// }

// three();


// JS IS SINGLE THREADED

// let a = 25 ;
// console.log(a);
// let b = 10;
// console.log(b);
// console.log(a + b);

// setTimeout (() => {
//     console.log("dhoni kumar");
// },2000);

// setTimeout (() => {
//     console.log("dhoni kumar");
// },2000);

// console.log("hello...");


// CALL BACK HELL////////////////////////


// h1 = document.querySelector("h1");

// function changeColor (color, delay, nextColorChange) {
//     setTimeout(() => {
//         h1.style.color = color;
//         if (nextColorChange) nextColorChange();
//     }, delay)
// }

// changeColor("red" , 1000, () => {
//     changeColor("orange", 1000, () => {
//         changeColor("green", 1000, () => {
//             changeColor("yellow" , 1000,);
//             changeColor("blue" ,1000, () => {
//                 changeColor("black" , 1000);

//             });
//         });
//     });
// } );

// callback nesting ---> callback hell 




// function savetoDb (data, succes, failure) {
//     let internetSpeed = Math.floor(Math.random()*10)+1;
//     if (internetSpeed >4) {
//         succes();
//     } else {
//         failure();
//     }
// }

// savetoDb ("dhoni kumar" , ()=> {
//     console.log("success : your data was saved");
//     savetoDb ("harshit", () => {
//         console.log("success2 : your data was saved");
//         savetoDb("shweta", () => {
//             console.log("success3 : your data was saved");
//         }, () => {
//              console.log(" failure3 : weak connection, data not saved");
//         });
//     },
//      () => {
//         console.log(" failure2 : weak connection, data not saved");
//     });
// }, 
// () => {
//     console.log(" failure : weak connection, data not saved");
// });


// PROMISES /////////////////////////////

// function savetoDb (data) {
//     return new Promise ((resolve, reject) => {
//         let internetSpeed = Math.floor(Math.random()*10)+1;
//         if (internetSpeed > 4) {
//             resolve ("success : data was saved");            
//         } else {
//             reject ("failure : weak connection");

//         }

//     });
// }

// savetoDb ("dhoni kumar") 
// .then ((result) => {
//     console.log("promise was resolved");
//     console.log("result of promise :" , result);    
//     return savetoDb ("helloworld");
// })
// .then ((result) => {
//     console.log("data2 saved");
//     console.log("result of promise : ", result);
    
//     return savetoDb("harshit");
// })
// .then ((result) => {
//     console.log("data3 saved ");
//     console.log("result of promise : ", result);
    
    
// })
// .catch((error) => {
//     console.log("promise was rejected");
//     console.log("error of promise ", error);
    
    
// });





h1 = document.querySelector("h1");

function changeColor (color, delay, ) {
    return new Promise((resolve , reject ) => {
    setTimeout(() => {
        h1.style.color = color;
        resolve("color changed");
    }, delay)
        
    });
}


changeColor ("red" , 1000)
.then(() => {
   console.log("red color was completed ");
   return changeColor("orange", 1000);
   
})
.then (() => {
    console.log("orange color was comleted ");
    return changeColor("green", 1000)
})
.then (() => {
    console.log("green color was complete ");
    return changeColor("yellow" , 1000)
    
})

.then (() => {
    console.log("yellow color was comleted");
    
})


