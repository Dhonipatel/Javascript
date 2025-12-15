// // AXIOS =>  LIBARARY TO MAKE HTTP REQUEST

//  let btn = document.querySelector("button");
//   let url2 = "https://dog.ceo/api/breeds/image/random";


// btn.addEventListener("click", async () => {
// let link = await getImage();
//  let img = document.querySelector("#result");
//  img.setAttribute("src", link);
//  console.log(link);
 


// });
// async function getImage() {
//    try {
//       let res = await axios.get(url2);
//       return res.data.message;
//    } catch (e) {
//       console.log("error -", e);
//       return "/";
      
//    }
// }

    




// btn.addEventListener("click", async () => {
// let fact = await getFacts();
// console.log(fact);

//  let p = document.querySelector("#result")
//  p.innerHTML= fact;

// });

//  let url = "https://catfact.ninja/fact";

//     async function  getFacts() {   
// try {
//     let res = await axios.get(url);
//     return res.data.fact;
//  } catch (e) {
//     console.log("error -", e);
//     return "NO fact found";
//  }
    
// }


// AXIOS SENDING HEADERS /////////////////


// const url = "https://icanhanzdadjoke.com/";

// async function getJokes() {
//    try {
//       const config = {headers : {Accept : "application/json"} };
//       let res = await axios.get(url, config);
//       console.log(res.data);
//    } catch (err) {
//       console.log(err);
      
//    }
// }



let url = "https://universities.hipolabs.com/search?name=";
btn = document.querySelector ("button");
btn.addEventListener("click", async () =>  {
getColleges();
   
})

let country = "nepal";

async function getColleges() {
   try {
      let res = await axios.get(url + country);
   console.log(res);
   
   } catch (e) {
      console.log("error :", e);
      
   }
} 
