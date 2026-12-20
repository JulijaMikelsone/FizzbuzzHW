const main = document.querySelector("main");

const generateButton = document.querySelector("#generate");
generateButton.addEventListener("click", generateFizzBuzz);

const clearButton = document.querySelector("#clear");
clearButton.addEventListener("click", clearFizzBuzz);

let soundUnlocked = false;

document.addEventListener("click", function() {
    soundUnlocked = true;
});

const mainCat = document.querySelector("#mainCat");
const mainCatSound = new Audio("huh.mp3");

mainCat.addEventListener("mouseenter", function() {
    if (soundUnlocked) {
        mainCatSound.currentTime = 0;
        mainCatSound.play();
    }
});

function generateFizzBuzz(){
    const start = Number(document.querySelector("#start").value); // stores number entered in the Start input
    const end = Number(document.querySelector("#end").value); // stores number in End input
    const fizz = Number(document.querySelector("#fizz").value); // stores fizz number
    const buzz = Number(document.querySelector("#buzz").value); // stores buzz number
    const meowSound = new Audio("meow.mp3");
   

    if (fizz <=0 || buzz <= 0 || start > end) {
        alert("Please enter valid numbers 0 <= ...!")
        return;
    }

   main.innerHTML = "";

   for (let i = start; i <= end; i++) {
    
    const box = document.createElement("div");
    box.id = "myid" + (i - start + 1) // Creates uniqe IDS

    if (i % fizz === 0 && i % buzz === 0) {
      box.innerText = "FizzBuzz";
      box.className = "fizzbuzz";

      const cat = document.createElement("img"); // adds a pic of a cat
      cat.src = "cat.gif";
      cat.alt = "Cool cat"; 
      cat.className = "cat-picture";

      box.appendChild(cat);

      cat.addEventListener("mouseenter", function(){
         meowSound.currentTime = 0;
         meowSound.play();
      })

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