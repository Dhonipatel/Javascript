
// let arr = [1,2,3,4, 5,];

// arr.forEach (function(el) {
//     console.log(el);
    
// });


// function print (el) {
//     console.log(el);
    
// }
// arr.forEach(print);



// array method MAP ///////////////////

// let num = [1 ,2, 3, 4,];

// let double = num.map((el) => {
//     return el * 2;
// });

// let student = [{
//     name : "dhoni kumar",
//     marks: 95,
// },
// {
//     name: "shweta",
//     marks: 96,

// },
// {
//     name : "harshit",
//     marks : 97,
// },
// ];
// let gpa = student.map((el) => {
//     return el.marks / 10;
// });

// ARRAY METHOD FILTER /////////

// let nums = [1, 3, 4, 5, 6, 2, 4, 6, 7, 8, 9, 5, 7,];
// let even = nums.filter((el) => {
//     return el % 2 == 0;
// });

// let odd= [1, 3, 4, 5, 6, 2, 4, 6, 7, 8, 9, 5, 7,];
// let ans = nums.filter((el) => {
//     return el % 2 != 0;
// });


// array method  every ///////////////////

//  [2, 4, 6].every((el) => {
//     el%2 ==0;
// })
// array method some///////////////////

//  [2, 4, 6].every((el) => {
//     el%2 ==0;
// })


// ARRAY METHOD reduce /////////

// let nums = [1, 2, 3, 4];
// let finalval = nums.reduce((res ,el) => {  
//     console.log(res);
//     return res + el;
// });
// console.log(finalval);


// REDUCE MAXIMUM VALUE FINED //////

// let arr = [1 , 2, 4, 5, 6 ,7,8, 9 ];
// let max = -1 ;
// for (let i = 0; i<arr.length; i++) {
//     if (max < arr[i]) {
//           max = arr[i];
//     }
// }

// console.log(max);

// let nums = [1 , 2, 4, 5, 6 ,7,8, 9 ];

// let result = nums.reduce( (max , el) => {
//     if (el > max) {
//         return el;
//     } else {
//         return max;
//     }
// });

// DEFULT PARAMETERS

function sum(a, b =3) {
    return a +b;
}


// SPREAD //////////

// let arr = [1, 2, 3, 4, 5, 6,  6, 7,];

// console.log(Math.min(...arr));

// console.log(..."apnacollege");

// SPREAD WITH ARRAY LITERAL //////////

// let chars = [..."hello "];

// let odd = [1, 2, 3, 4, 5, 6, 7];
// let even = [1, 2, 3, 5, 6, 6,];
// let nums = [...even, ...odd]


// SPREAD WITH OBJECT LITERAL///

// const data = {
//     email : "iamdhoni@gamil.com",
//     password : "abcd",
// };
// const dataCopy = {...data, id: 123, country: "india"};

// let arr= [ 1, 2, 4, 5, 6,];
// let ob1 = {...arr};


// let ob2 = {..."hello"};


// REST ///////////////////////////

// function sum (...args) {
//     for ( let i =0; i<args.length; i++) {
//         console.log("you gave us ", args[i]);
        
//     }
// }

// function min () {
//     console.log(arguments);
    
// }

// function sum (...agrs) {
//     return agrs.reduce((sum , el) => sum+ el);

// }


function min (...args) {
    return args.reduce((min , el ) => {
        if ( min > el) {
            return el;
        } else {
            return min;
        }
    });
}



// DESTRUCTURING //////////////////


let names = ["tony", "bruce","steve","peter"];
let [winner , runnerup] =names;
console.log((winner , runnerup));


// DISTRUCTURING IN OBJECTS/////

const student = {
    name: "dhoni",
    age :14,
    class: 12,
    subject: ["hindi", "english","math","chemistry"],
    username: "dhoni@123",
    password : "ahdb"
};

let {usernamer: user, password: secret , city : place ="bihar"} = student;