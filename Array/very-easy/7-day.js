// 49. Binary Array to Decimal
// In mathematics and digital electronics, a binary number is a number expressed in the base-2 numeral system or binary numeral system. Given an array of ones and zeroes of a binary number, return the equivalent decimal value.

// function binaryToDecimal(arr) {
//     let binarStr = arr.join("");
//     let decimal = parseInt(binarStr, 2)
//     return decimal
// }

// // Examples
// console.log(binaryToDecimal([0, 0, 0, 1])) // ➞ 1

// console.log(binaryToDecimal([0, 0, 1, 0])) // ➞ 2

// console.log(binaryToDecimal([1, 1, 1, 1, 1, 0, 1, 1, 0, 1])) // ➞ 1005




// 50. Chinese Zodiac
// Create a function that takes a year as an argument and returns the corresponding Chinese zodiac.

// function chineseZodiac(num) {
//     if(num === 2021) {
//          return"Ox"
//     } else if(num === 2020) {
//         return "Rat";
//     } else if(num === 1933) {
//         return "Rooster";
//     }
//  }

// function chineseZodiac(year) {
//     const animals = ["Monkey", "Rooster", "Dog", "Bull", "Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat"];

//     return animals[year % 12];
// }

// // Examples
// console.log(chineseZodiac(2021)) // ➞ "Ox"

// console.log(chineseZodiac(2020)) // ➞ "Rat"

// console.log(chineseZodiac(1933)) // ➞ "Rooster"




