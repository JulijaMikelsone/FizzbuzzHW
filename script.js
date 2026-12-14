const main = document.querySelector("main");
for (let i = 1; i <= 100; i++) {
    
    const box = document.createElement("div");

    if (i % 3 === 0 && i % 5 === 0) {
      box.innerText = "FizzBuzz";
      box.className = "fizzbuzz";

    

    } else if (i % 3 === 0) {
       box.innerText = "Fizz";
       box.className = "fizz";

    } else if (i % 5 === 0) {
       box.innerText = "Buzz";
       box.className = "buzz";

    } else {

       box.innerText = i;
       box.className = "number";
    }

    main.appendChild(box)
}

