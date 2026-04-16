// 44. Add the Index
// Given an array of numbers, create a function which returns the same array but with each element's index in the array added to itself. This means you add 0 to the number at index 0, add 1 to the number at index 1, etc...

// function addIndexes(arr) {
//     for(let i = 0; i < arr.length; i++) {
//          arr[i] = arr[i] + i;
//     }
//     return arr;
// }

// // Examples
// console.log(addIndexes([0, 0, 0, 0, 0])) // ➞ [0, 1, 2, 3, 4]

// console.log(addIndexes([1, 2, 3, 4, 5])) // ➞ [1, 3, 5, 7, 9]

// console.log(addIndexes([5, 4, 3, 2, 1])) // ➞ [5, 5, 5, 5, 5]




// 45. Sum Greater Than Five
// Write a function that returns the sum of elements greater than 5, in the given array .

// function sumFive(arr) {
//     return arr.reduce((sum, num) => {
//         if(num > 5) {
//             return sum + num;
//         } else {
//             return sum;
//         };
//     }, 0)
// }

// function sumFive(arr) {
//     let sum = 0;
//     for(let i = 0; i < arr.length; i++) {
//         if(arr[i] > 5) {
//             sum += arr[i];
//         }
//     }
//     return sum;
// }

// // Examples
// console.log(sumFive([1, 5, 20, 30, 4, 9, 18])) // ➞ 77

// console.log(sumFive([1, 2, 3, 4])) // ➞ 0

// console.log(sumFive([10, 12, 28, 47, 55, 100])) // ➞ 252




// 46. Filter Strings from Array
// Create a function that takes an array of strings and numbers, and filters out the array so that it returns an array of integers only.

// function filterArray(arr) {
//     return arr.filter(x => typeof x === "number");
// }

// // Examples
// console.log(filterArray([1, 2, 3, "a", "b", 4])) // ➞ [1, 2, 3, 4]

// console.log(filterArray(["A", 0, "Edabit", 1729, "Python", "1729"])) // ➞ [0, 1729]

// console.log(filterArray(["Nothing", "here"])) // ➞ []




// 47. Burglary Series (11): Say What
// The insurance guy calls again. Apparently, they were informed by your spouse that some items were not stolen at all and you failed to mention this detail to them. This is a fraud attempt! You freeze and mumble something unintelligible. Find out what you said.

// Given an object, return a string that concatenates all the values and adds the 2nd key at the end. Make sure you keep an empty space between them but not at the beginning or end of the string. Look at the examples for a clearer picture.

// function sayWhat(obj) {
//     let keys = Object.keys(obj);
// let values = Object.values(obj)

// let valstr = values.join(" ");

// let secondKey = keys[1];

// let finalStr = valstr + " " + obj[secondKey];
// return finalStr
// }

// // Examples
// console.log(sayWhat({ 1: "Mommy", 2: "please", 3: "help" })) // ➞ "Mommy please help please"

// console.log(sayWhat({ 1: "Me", 2: "innocent", 3: "is" })) // ➞ "Me innocent is innocent"

// console.log(sayWhat({ 1: "Must", 2: "lawyer", 3: "call" })) // ➞ "Must lawyer call lawyer"




// 48. True Ones, False Zeros
// Create a function that returns an array of booleans from a given number by iterating through the number one digit at a time and appending true into the array if the digit is 1 and false otherwise.

function integerBoolean(num) {
    let str = num.toString();
    let result = [];
    for(let i = 0; i < num.length; i++) {
        if(str[i] === "1") {
            result.push(true);
        } else {
            result.push(false);
        }
    }
    return result;
}

// Examples
console.log(integerBoolean("100101")) // ➞ [true, false, false, true, false, true]

console.log(integerBoolean("10")) // ➞ [true, false]

console.log(integerBoolean("001")) // ➞ [false, false, true]
