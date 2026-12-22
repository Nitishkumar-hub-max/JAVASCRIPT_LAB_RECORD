const prompt = require("prompt-sync")();

let word = prompt("Enter a string: ");

let reverse = "";

for (let i = word.length - 1; i >= 0; i--) {
    reverse += word[i];
}

console.log(reverse);