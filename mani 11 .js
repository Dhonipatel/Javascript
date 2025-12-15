// let div = document.querySelector("div");
// let ul = document.querySelector("ul");
// let li= document.querySelector("li");

// div.addEventListener("click", function(event) {
//     console.log("div was clicked");
//     event.stopPropagation();
    
// });


// ul.addEventListener("click", function(event) {
//     console.log("ul was clicked");
//        event.stopPropagation();
    
// });



// li.addEventListener("click", function(event) {
//     console.log("li was clicked");
//        event.stopPropagation();
    
// });



// ACTIVITY ///////////////////////////////////

let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener("click", function() {
    let item = document.createElement("li");
    item.innerText = inp.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete");

    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value="";
});

ul.addEventListener("click", function (event) {
    if (event.target.nodeName == "BUTTON") {
        let listItem = event.target.parentELement;
        console.log(listItem);
        
        console.log("deleted");
        
    }
});

// let delBtns = document.querySelectorAll(".delete");
// for (delBtn of delBtns ) {
//     delBtn.addEventListener("click", function () {
//       let par = this.parentElement;
//       console.log(par);
//       par.remove();
      
        
//     });
// }