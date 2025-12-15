// // FUNCTION IN JS ////////////////////////

//  function hello () {
//     console.log("hello");
    
//  }

//  hello();

//  function printname() {
//     console.log("dhonikumar");
    
//  }
//  printname();

//  function print1to5() {
//     for(let i=0; i<=5; i++) {
//         console.log(i);
        
//     }
//  }
//  print1to5();

//  function isauldt() {
//     let age = 18;
//     if(age >= 18) {
//     console.log("audult");
    
//     } else {
//         console.log(" not adult");
        
//     }
//  }
 
//  isauldt ();

 
// //  FUNCTION WITH ARDUMENTS /////////////


// function printinfo (name , age) {
//     console.log(`${name} s age is ${age}`);
    
// }

// printinfo("dhoni kumar",20);


// function sum(a , b) {
//     console.log(a +b);
    
// }
// sum(2 ,3);
// sum(3,9);



// RETURN KEY IN JS ////////////////

// function sum (a ,b) {
//     return a+b;
// }
// let s = sum (3 ,4);
// console.log(s);

// function sum(a ,b ) {
//     console.log("hello");
//     console.log("hello");
//     return a+b;
//     console.log("hello");
//     console.log("dhoni kumar");
// }


// function isauldt (age) {
//     if(age <=18) {
//         return "adilt";
        
//     }else {
//         return "not adult";
        
//     }
// }
// isauldt(15);


// SCOPE ///////////////////

// function scope///////////////

//  let sum = 54; //global scope
//  function calsum (a , b) {
//     let sum = a +b; //function scope
//     console.log(sum);
    
//  }

//  calsum(1,2);

// BLOCK SCOPE////////////


// {
//     let a = 25;
// }
// console.log(a);

// for (let i = 1; 1<=10; i++) {
//     console.log(i);
    
// }
// console.log(i);

// let age = 25
// if (age >=18) {
//     let str ="adult";
// }
// console.log(str);


// LEXICAL SCOPE/////////////////

// function outerFunc () {
//     let x = 10;
//     let y =15 ;
//     function innerFunc() {
//         // let a = 20;
//         console.log(x);
//         console.log(y);
        
//     }
//     // console.log(a);
//     innerFunc();
// }
// outerFunc();


// // FUNCTION EXPRESSION ////////////


// let name = "dhoni";
 
// let sum = function (a, b) {
//     return a+b;
// }

// let hello = function () {
//     console.log("namsate");
    
// }



// function multipleGreet (func, count) {
//     for (let i=1; i<=count; i++){
//          func();
//     }
//     let greet = function () {
//         console.log("hello");
        
//     }

// }
// multipleGreet(greet,10)



function oddevenFactory(request) {
    if (request == "add") {
        let odd = function(n) {
            console.log((!(n%2 == 2)));
         }
                
          return odd;
    } else if (request == "even") {
        let even = function (n) {
            console.log(n%2 ==0);
            
        }
        return even;
    }else{
        console.log("wrong request");
        
    }
}
let request = "odd";


// METHODS////////////////////

const caclutor = {
    num :55,
    add : function (a,b) {
        return a+b;
    },
     sum : function (a,b) {
        return a-b;
    },
     mul : function (a,b) {
        return a*b;
    }

     }

    //  methods shorthand/
     
const caclutor2 = {
    num :55,
    add  (a,b) {
        return a+b;
    },
     sum  (a,b) {
        return a-b;
    },
     mul (a,b) {
        return a*b;
    }

     }