

// h1 = document.querySelector("h1");

// function changeColor (color, delay, ) {
//     return new Promise((resolve , reject ) => {
//     setTimeout(() => {
//         h1.style.color = color;
//         resolve("color changed");
//     }, delay)
        
//     });
// }


// changeColor ("red" , 1000)
// .then(() => {
//    console.log("red color was completed ");
//    return changeColor("orange", 1000);
   
// })
// .then (() => {
//     console.log("orange color was comleted ");
//     return changeColor("green", 1000)
// })
// .then (() => {
//     console.log("green color was complete ");
//     return changeColor("yellow" , 1000)
    
// })

// .then (() => {
//     console.log("yellow color was comleted");
    
// })


// ASYNC FUNCTION ///////////////////////


// async function greet() { 
//     // throw "some random error";
//     return "hello";

// }
// greet()
// .than ((result) => {
//     console.log("promise was resolved");
//     console.log("result was :", result);
// })
// .catch ((err) => {
//     console.log("promise was rejected with err : ", err);
    
// })

// let demo = async () => {
//     return 5;
// };



// ASYNC AND  AWAIT /////////////


// function getNum () {
//     return new Promise ((resolve , reject) => {
//         setTimeout(() => {
//             let num = Math.floor(Math.random() *10) +1;
//             console.log(num);
//             resolve();
            
//         }, 1000);
//     });
// }

// async function demo () {
//     await getNum();
//     await getNum();
//     await getNum();
//     await getNum();
//     getNum();
// }

// h1= document.querySelector("h1");


// function changeColor(color , delay) {
//     return new Promise ((resolve , reject) => {
//         setTimeout(() => {
//             let num = Math.floor(Math.random() *5)+1
//             if (num > 3) {
//                 reject("promise rejected");
//             }
//             h1.style.color= color;
//             console.log(`coloar changed to ${color}!`);
//             resolve("color changed");           
//         }, delay);
//     });

// }

// async function demo() {
//     try {
//     await changeColor("red",1000);
//     await changeColor("orange",1000);
//     await changeColor("yellow",1000);
//     await changeColor("blue",1000);

//     } catch (err) {
//         console.log("error cought");
//         console.log(err);

        
//     }

//     let a = 5;
//     console.log("a");
//     console.log("new number" , a+5);
    
    
// }



// JSON /////////////////////////

// let jsonRes = '{"fact":"Approxmately 1/3 of cat owner think their pets are able to read their minds .","length": 78}';

// let valueRes = JSON.parse(jsonRes);
// console.log(validRes);


// let student = {
//     name: "dhonikumar",
//     marks: 95,
// }



// OUR FIRST Request
// USING FETCH

// let ulr = "https://catfact.ninja/fact";

// fetch(url)
// .than((res) => {
//     return res.json();
// })
// .than ((data) => {
//     console.log("dat1 =", data.fact);
//     return fetch(url);
// })
// .than((res) => {
//     return res.json();

// })
// .than((data2) => {
//     console.log("data =", data2.fact);
    
// })
// .catch((err) => {
//     console.log("ERROR -", err);
    
// });


 let ulr = "https://catfact.ninja/fact";
//

// async function getFacts() {
//     try {

//         let res = await fetch(url);
//         let data = await res.json();
//         console.log(data.fact);

//         let res2= await fetch(url);
//         let data2 = await res2.json();
//         console.log(data2.fact);
//     } catch (e) {
//         console.log("error -",e);
        
//     }
//     console.log("bye");
    
// }