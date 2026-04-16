// 51. Learn Lodash: _.fill, Fill an Array With New Values
// According to the lodash documentation, _.fill Fills elements of an array with the value from start to, but not including, end. Note that this method mutates the array.

// This challenge requires you to write your own version of this function without using lodash so that you can better understand it works.

// Arguments
// array (Array): The array to fill.
// value (*): The value to fill array with.
// [start=0] (number): The start position.
// [end=array.length] (number): The end position.

// Returns
// (Array): Returns array.

// function fill(array, value, start = 0, end = array.length) {
//     for(let i = start; i < end; i++) {
//         array[i] = value;
//     }
//     return array;
// }
// // Examples
// var array = [1, 2, 3]

// console.log(fill(array, "a")) // ➞ ["a", "a", "a"]

// console.log(fill(Array(3), 2)) // ➞ [2, 2, 2]

// console.log(fill([4, 6, 8, 10], "*", 1, 3)) // ➞ [4, "*", "*", 10]




// 52. The Forbidden Letter
// Given a letter and an array of words, return whether the letter does not appear in any of the words.

// function forbiddenLetter(letter, arr) {
//     for(let i = 0; i < arr.length; i++) {
//         if(arr[i].includes(letter)) {
//             return false;
//         }
//     }
//     return true;
// } 
    
// // Examples
// console.log(forbiddenLetter("r", ["rock", "paper", "scissors"])) // ➞ false

// console.log(forbiddenLetter("a", ["spoon", "fork", "knife"])) // ➞ true

// console.log(forbiddenLetter("m", [])) // ➞ true




// 53. Designing Rugs
// Write a function that accepts the width and height (m, n) and an optional proc s and generates an array with m elements. Each element is a string consisting of either:

// The default character (hash #) repeating n times (if no proc is given).
// The character passed in through the proc repeating n times.

// function makeRug(m = 3, n = 5, s = "#") {
//     let rug = []
//     for(let i = 0; i < m; i++) {
//         rug.push(s.repeat(n))
//     }
//     return rug;
// }

// Examples
// console.log(makeRug(3, 5)) // ➞ [
//   "#####",
//   "#####",
//   "#####"
// ]

// console.log(makeRug(3, 5, '$')) // ➞ [
//   "$$$$$",
//   "$$$$$",
//   "$$$$$"
// ]

// console.log(makeRug(2, 2, 'A'))  // ➞ [
//   "AA",
//   "AA"
// ]

// Notes
// You can set a value for the parameter when creating the function e.g. function (x = 3)

// 54. Tallest Birthday Cake Candles
// You are in charge of the cake for a child's birthday. You have decided the cake will have one candle for each year of their total age. They will only be able to blow out the tallest of the candles. Count how many candles are tallest.

// function birthdayCakeCandles(candles) {
//     let maxHeight = Math.max(...candles);
//     let count = 0;

//     for(let i = 0; i < candles.length; i++) {
//         if(candles[i] === maxHeight) {
//             count++;
//         }
//     }
//     return count;
// }

// function birthdayCakeCandles(candles) {
//     let maxHeight = Math.max(...candles);
//     return candles.filter(c => c === maxHeight).length;
// }

// Examples
// console.log(birthdayCakeCandles([4, 4, 1, 3])) // ➞ 2
// The maximum height candles are four units high.
// There are two of them, so you return 2.

// console.log(birthdayCakeCandles([3, 2, 1, 3])) // ➞ 2

// console.log(birthdayCakeCandles([82, 49, 82, 82, 41, 82, 15, 63, 38, 25])) // ➞ 4




// 55. Cleaning Up Messy Arrays
// Create a function that takes an array. This array will contain numbers represented as strings.

// Your function should split this array into two new arrays. The first array should contain only even numbers. The second only odd. Then, wrap these two arrays in one main array and return it.

// Return an empty array if there are no even numbers, or odd.

function cleanUpArray(arr) {
    let nums = arr.map(Number);

    let evens = nums.filter(n => n % 2 == 0);

    let odds = nums.filter(n => n % 2 !== 0);

    return [evens, odds];
}

// Examples
console.log(cleanUpArray(["8"])) // ➞ [[8], []]

console.log(cleanUpArray(["11"])) // ➞ [[], [11]]

console.log(cleanUpArray(["7", "4", "8"])) // ➞ [[4, 8], [7]]

console.log(cleanUpArray(["9", "4", "5", "8"])) // ➞ [[4, 8], [9, 5]]
