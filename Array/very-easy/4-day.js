// 31. Array of Word Lengths
// Create a function that takes an array of words and transforms it into an array of each word's length.

// function wordLengths(arr) {
//     return arr.map(arr1 => arr1.length)
// }

// // Examples
// console.log(wordLengths(["hello", "world"])) // ➞ [5, 5]

// console.log(wordLengths(["Halloween", "Thanksgiving", "Christmas"])) // ➞ [9, 12, 9]

// console.log(wordLengths(["She", "sells", "seashells", "down", "by", "the", "seashore"])) // ➞ [3, 5, 9, 4, 2, 3, 8]




// 32. First Class, Second Class and Third Class Levers
// Levers are simple machines with a rigid beam and a fulcrum. From the picture below, you can see that there are 3-types of levers: first class, second class and third class.

// In a first class lever, the fulcrum is situated in the middle with the effort and the load being positioned opposite of each other.
// In a second class lever, the fulcrum is situated in the right with the effort on the left and the load in the middle.
// In a third class lever, the fulcrum is situated in the left with the effort being in the middle and the load being on the right.


// Given an array that contains the fulcrum "f", the effort "e", and the load "l", write a function that determines whether or not the array shows a first class lever, second class lever, or a third class lever.

// function determineLever(arr) {
//     if(arr[1] === "f") {
//         return "first class lever";
//     } else if (arr[2] === "f") {
//         return "second class lever";
//     } else if (arr[0] === "f") {
//         return "third class lever";
//     }
// }

// function determineLever(arr) {
//     const pos = arr.indexOf("f");
//     if(pos == 1) return "first class lever";
//     if(pos == 2) return "second class lever";
//     if(pos == 0) return "third class lever";
// }

// function determineLever(arr) {
//     switch (arr.indexOf("f")) {
//         case 1:
//             return "first class lever";
//         case 2:
//             return "second class lever";
//         case 0:
//             return "third class lever";
//     }
// }


// Examples
// console.log(determineLever(["e", "f", "l"])) // ➞ "first class lever"

// console.log(determineLever(["e", "l", "f"])) // ➞ "second class lever"

// console.log(determineLever(["f", "e", "l"])) // ➞ "third class lever"




// 33. Difference of Volumes of Cuboids
// Create a program that will take two arrays of integers, a and b. Each array will consist of 3 positive integers, representing the dimensions of cuboids a and b. Find the difference of the cuboids' volumes.

// For example, if the parameters passed are ([2, 2, 3], [5, 4, 1]), the volume of a is 12 and the volume of b is 20. Therefore, the function should return 8.

// function findDifference(arr1, arr2) {
//     let volume1 = arr1[0] * arr1[1] * arr1[2];
//     let volume2 = arr2[0] * arr2[1] * arr2[2];

//     return Math.abs(volume1 - volume2);
// }

// function findDifference(arr1, arr2) {
//     let volume1 = arr1.reduce((a, b) => a * b, 1)
//     let volume2 = arr2.reduce((a, b) => a * b, 1);

//     return Math.abs(volume1 - volume2);
// }

//  Examples
// console.log(findDifference([ 28, 16, 29 ], [ 7, 8, 17 ])) // ➞ 12040

// console.log(findDifference([ 9, 22, 18 ], [ 16, 24, 10 ])) // ➞ 276

// console.log(findDifference([ 1, 9, 25 ], [ 10, 7, 9 ])) // ➞ 405

// console.log(findDifference([ 7, 6, 16 ], [ 26, 9, 26 ])) // ➞ 5412




// 34. Spaces Between Each Character
// Create a function that takes a string and returns a string with spaces in between all of the characters.

// function spaceMeOut(str) {
//     return str.split("").join(" ")
// }

// // Examples
// console.log(spaceMeOut("space")) // ➞ "s p a c e"

// console.log(spaceMeOut("far out")) // ➞ "f a r   o u t"

// console.log(spaceMeOut("elongated musk")) // ➞ "e l o n g a t e d   m u s k"




// 35. Even or Odd?
// Given an array of integers, determine whether the sum of its elements is even or odd.

// The return value should be a string ("odd" or "even").

// If the input array is empty, consider it as an array with a zero ([0]).

// function evenOrOdd(arr) {
//     let sum = arr.reduce((a, b) => a + b, 0);
//     if(sum % 2 === 0) {
//         return "even";
//     } else {
//        return "odd"
//     }
// }

function evenOrOdd(arr) {
    let sum = arr.reduce((a, b) => a + b, 0);
    return sum % 2 === 0 ? "even" : "odd"
}

// Examples
console.log(evenOrOdd([0])) // ➞ "even"

console.log(evenOrOdd([1])) // ➞ "odd"

console.log(evenOrOdd([])) // ➞ "even"

console.log(evenOrOdd([0, 1, 5])) // ➞ "even"
