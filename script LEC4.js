// for loop 

// for (let i =1; i<=5; i++) {

//     console.log(i);
// }



// for (let i =10; i>= 1; i--) {
//     console.log(i);
    
// }

// print odd Number ///////////

// for (let i = 1; i<=15; i = i+2){
//     console.log(i);
    
// }

// backward 

// for (let i= 15; i>=1; i = i-2) {
//     console.log(i);
    
// }


// print all even numbers (2 to 10)////////////////\

// for (let i = 2; i<=100; i = i+2) {
//     console.log(i);
    
// }

// backward

// for (let i = 10; i>=2; i = i-2) {
//     console.log(i);
    
// }


// infinite loop ///////////////////

// for (let i = 1; i>=0; i++) {
//     console.log(i)
    
// }


// print the multipliction

// let n =prompt("write your number")
// n = parseInt(n);
// for(let i = n; i <=n*10; i = i+n) {
//     console.log(i);
    
// }



// for (let i = 5; i<=50; i = i+5) {
//     console.log(i);
    
// }

// backward


// for (let i = 50; i>=5; i = i-5) {
//     console.log(i);
    
// }



// NESTED FOR LOOP //////////////////////

// for (let i=1; i <=3; i++) {
//     for (let j =1; j<=3; j++){
//         console.log(j);
        
//     }
// }


// WHILE LOOP /////////////////////

// let i = 1;
// while (i <=10){
//     console.log(i);
//     i++;
    
// }


// let i = 0;
// while (i <=20) {
//     console.log(i);
//     i++;
    
// }


// const favmovie = "avatar";
//    let guess = prompt("guess my fav movie") ;

//    while ( (guess !=favmovie) && (guess != "quit") ) {
//     guess = prompt("wrong guess. please try again");

    
//    }
//    if (guess== favmovie) {
//       console.log("constrats");
      
//    }else {
//       console.log("your quit");
      
//    }


// BREAK KEYBORD/////////////////////////


// let i = 1;
// while (i<=5) {
//    if (i == 3) {
//       break;
//    }
//    console.log(i);
//    i++;
   
// }

// const favmovie = "avatar";
//    let guess = prompt("guess my fav movie") ;

//    while ( (guess !=favmovie) ) {
//       if (guess == "quit") {
//          console.log("your quit");
//          break; 
//       }
//     guess = prompt("wrong guess. please try again");

    
//    }
//    if (guess== favmovie) {
//       console.log("constrats");
      
//    }


   // LOOPS WITH ARRAYS/////////

   // let fruits = ["mango","apple","litchi","orange",];
   // fruits.push("pineapple");


   // for (let i =0; i<fruits.length; i++) {
   //    console.log(i, fruits[i]);
      
   // }

   // backward

   // for (let i = fruits.length-1; i>0; i--) {
   // console.log(i, fruits[i]);
   
   // }

//  LOOPS WITH ARRAYS//////////
// NASTED LOOPS WITH NESTED ARRAYS
   
   // let heroes = [
   //    ["ironman","spiderman","thor"],
   //    ["superman","wonder woman","flash"]
   // ]
   // for (let i=0; i<heroes.length; i++) {
   //    console.log(i, heroes[i], heroes[i].length);
   //    for(let j =0; j<heroes[i].length; j++){
   //       console.log(`j=${j}, ${heroes[i][j]}`);
         
   //    }
      
   // }

   // let  student = [["dhoni",60],["shweta" ,99],["harshit",80]];
   // for (let i=0; i<student.length; i++) {
   //    console.log(`info of student #${i+1}`);
   //    for (let j=0; j<student[i].length; j++){
   //       console.log(student[i][j]);
         
   //    }
      
   // }


// FOR OF LOOP'/////////////////////////

// let fruits = ["mango","banana","apple", "orange","litchi"];

// for (fruit of fruits) {
//    console.log(fruit);
   
// }
// for (char of "appnacollge") {
//    console.log(char);
   
// }

 
// // NASTED OF LOOP////////////////////
// let heroes = [["superman","batman","wonderman", ],["spiderman","iroman,","thor"]];
// for(list of heroes) {
//    for (hero of heroes) {
//       console.log(hero);
      
//    }
// }


// TODO APP////////////////////////

 let todo = [];
let req = prompt("please enter your request");

 while (true) {
   if (req == "quit") {
      console.log("quitting aap");
      break;
   }
   if (req == "list") {
      console.log("_____________________");
      for (let i=0; i<todo.length; i++) { 
         console.log( i, todo[i]);
      }
      console.log("_____________________");
   }else if (req == "add"){
     let task =prompt("please enter the task you want to add");
     todo.push(task);
     console.log("task added");

   }  else if (req == "delete") {
      let idx = prompt("please enter the task you want to add");
      todo.splice(idx ,1)
      console.log("task delete");
      
   } else {
      console.log("wromg request");
      
   }
 }


   