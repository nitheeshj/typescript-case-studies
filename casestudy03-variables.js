"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Declare a variable called city and assign it your favorite city as a string.
const city = "Palakkad";
//Declare a variable called temperature with type number and assign it a value.
const temperature = 41;
//Create a variable called isRaining and let TypeScript infer its type from the value you assign.
const isRaining = true;
/*Write a function called weatherReport that takes city, temperature, and isRaining as parameters and prints a message like:
"In <city>, it is <temperature>°C. Is it raining? <true/false>"*/
function weatherReport(city, temperature, isRaining) {
    console.log(`In ${city}, it is ${temperature}°C. Is it raining? ${isRaining}.`);
}
//Try calling the function with your variables.
weatherReport(city, temperature, isRaining);
//# sourceMappingURL=casestudy03-variables.js.map