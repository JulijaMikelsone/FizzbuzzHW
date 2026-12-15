const main = document.querySelector("main");


const start = document.querySelector("#start").value;

const generateButton = document.querySelector("#generate");
generateButton.addEventListener("click", generateFizzBuzz);

const clearButton = document.querySelector("#clear");
clearButton.addEventListener("click", clearFizzBuzz);


function generateFizzBuzz(){
    const start = Number(document.querySelector("#start").value);
    const end = Number(document.querySelector("#end").value);
    const fizz = Number(document.querySelector("#fizz").value);
    const buzz = Number(document.querySelector("#buzz").value);

    if (fizz <=0 || buzz <= 0 || start > end) {
        alert("Please enter valid numbers!")
        return;
    }

   main.innerHTML = "";

   for (let i = 1; i <= end; i++) {
    
    const box = document.createElement("div");

    if (i % fizz === 0 && i % buzz === 0) {
      box.innerText = "FizzBuzz";
      box.className = "fizzbuzz";

    

    } else if (i % fizz === 0) {
       box.innerText = "Fizz";
       box.className = "fizz";

    } else if (i % buzz === 0) {
       box.innerText = "Buzz";
       box.className = "buzz";

    } else {

       box.innerText = i;
       box.className = "number";
    }

    main.appendChild(box)
 }
}

function clearFizzBuzz() {
    main.innerHTML = "";
}