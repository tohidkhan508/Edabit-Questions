// 36. ES6: Destructuring Arrays II
// You can assign variables from nested arrays like this:

// const arr = ["cars", "planes", ["trains", ["motorcycles"]]]

// let trans1 = arr[0]
// let trans2 = arr[1]
// let trans3 = arr[2][0]
// let trans4 = arr[2][1][0]

// console.log(trans1) // outputs "cars"
// console.log(trans2) // outputs "planes"
// console.log(trans3) // outputs "trains"
// console.log(trans4) // outputs "motorcycles"
// With ES6, you can assign variables from arrays in a much more succinct way.




// 37. Get the Sum of All Array Elements
// Create a function that takes an array and returns the sum of all numbers in the array.

// function getSumOfItems(arr) {
//     return arr.reduce((a, b) => a + b);
// }

// // Examples
// console.log(getSumOfItems([2, 7, 4])) // ➞ 13

// console.log(getSumOfItems([45, 3, 0])) // ➞ 48

// console.log(getSumOfItems([-2, 84, 23])) // ➞ 105




// 38. Rotate the Array by One 🔄
// Given an array, rotate the values clockwise by one (the last value is sent to the first position).

// Check the examples for a better understanding.

// function rotateByOne(arr) {
//     let last = arr.pop();
//     arr.unshift(last);
//     return arr
// }

// // Examples
// console.log(rotateByOne([1, 2, 3, 4, 5])) // ➞ [5, 1, 2, 3, 4]

// console.log(rotateByOne([6, 5, 8, 9, 7])) // ➞ [7, 6, 5, 8, 9]

// console.log(rotateByOne([20, 15, 26, 8, 4])) // ➞ [4, 20, 15, 26, 8]




// 39. Invert an Array
// Create a function that takes an array of numbers arr and returns an inverted array.

// function invertArray(arr) {
//     return arr.map((num) => num * -1);
// }

// // Examples
// console.log(invertArray([1, 2, 3, 4, 5])) // ➞ [-1, -2, -3, -4, -5]

// console.log(invertArray([1, -2, 3, -4, 5])) // ➞ [-1, 2, -3, 4, -5]

// console.log(invertArray([])) // ➞ [] 




// 40. Get the File Name
// Create a function that returns the selected filename from a path. Include the extension in your answer.

// function getFilename(str) {
//      let arr = str.split("/")
//      return arr[arr.length - 1];
// }

// function getFilename(str) {
//     return str.split("/").pop();
// }

// // Examples
// console.log(getFilename("C:/Projects/pil_tests/ascii/edabit.txt")) // ➞ "edabit.txt"

// console.log(getFilename("C:/Users/johnsmith/Music/Beethoven_5.mp3")) // ➞ "Beethoven_5.mp3"

// console.log(getFilename("ffprobe.exe")) // ➞ "ffprobe.exe"




// 41. Array From a Range of Numbers
// Create a function that returns an array of all the integers between two given numbers start and end.

// function rangeOfNum(start, end) {
//     let result = [];
//     for(let i = start + 1; i < end; i++)   {
//         result.push(i);
//     }
//     return result;
// }

// // Examples
// console.log(rangeOfNum(2, 4)) // ➞ [3]

// console.log(rangeOfNum(5, 9)) // ➞ [6, 7, 8]

// console.log(rangeOfNum(2, 11)) // ➞ [3, 4, 5, 6, 7, 8, 9, 10]




// 43.Skip the Drinks with Too Much Sugar
// Write a function that takes an array of drinks and returns an array of only drinks with no sugar in them. Drinks that contain sugar (in this challenge) are:

function skipTooMuchSugarDrinks(drinks) {
    const sugarDrinks = ["fanta", "cola"];
    return drinks.filter(drink => !sugarDrinks.includes(drink))
}

// cola
// fanta
// Examples
console.log(skipTooMuchSugarDrinks(["fanta", "cola", "water"])) // ➞ ["water"]

console.log(skipTooMuchSugarDrinks(["fanta", "cola"])) // ➞ []

console.log(skipTooMuchSugarDrinks(["lemonade", "beer", "water"])) // ➞ ["lemonade", "beer", "water"]
