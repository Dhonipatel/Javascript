// // THIS KEYWORD 

// const student = {
//     name : "dhoni",
//     age : 23,
//     eng : 80,
//     math : 90,
//     phy :95,
//     getavg() {
//         let avg = (this.eng + this.math + this.phy) /3;
//         console.log(`${this.name} got avg mark = ${avg}`);
//     }
    
// }

// // TRY TO CATCH///////

// console.log("hello");
// console.log("hello");
// try{
//     console.log(a);
// } catch(err) {
//     console.log("cought an error .. a is not difine");
//     console.log(err);   
// }
// console.log("hello2");
// console.log("hello2");
// console.log("hello2");


// ARROW FUNCTION  MISCELLANEOUS TOPIC

// const sum = (a , b) => {
//     console.log(a +b);
    
// };

// const cube = (n)=> {
//     console.log(n*n*n);
    
// }

// ARROW FUNCTION IMPLICIT RETURN

// const mul = (n) => n*n*n;

// const sum = (a ,b) = a +b ;


// SET TINEOUT 

// console.log("Hi There !");

// setTimeout (()=> {
//     console.log("dhoni kumar");
// }, 4000)
// console.log("welcome to ");

// SET INTERVAL/////////////

// console.log("Hi There !");

// let id = setInterval(() =>{
//       console.log("DHONI KUMAR");
      
// },2000)


// let id2= setInterval(() =>{
//       console.log("DHONI KUMAR");
      
// },2000)


// let id3 = setInterval(() =>{
//       console.log("shweta");
      
// },3000)




const student ={
      name: "name",
      marks : 95 ,
      prop : this, //global scope
      getName : function () {
            console.log(this);
            return this.naem;
            
      },
      getMarks : () => {
            console.log(this); //peresents scope => window 
            return thisa.marks
      },
      getinfo1 : function () {
            settimeout (()=> {
                  console.log(this);
                  
            },2000);
            
      },
      getinfo2 : function () {
            settimeout (function () {
                  console.log(this);
                  
            },2000)

      }
} 
