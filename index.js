// Problem 1: Reverse a String

function ReverseString(str) {
    return str.split("").reverse().join("")
}
// console.log(ReverseString("Arafat"))

// Problem 2: Count Vowels in a String

function Count(str) {
    const Vowels = "aeiouAEIOU"
    let count = 0
    for (let Alpabate of str) {
        if (Vowels.includes(Alpabate)) {
            count++
        }
    }
    return count
}
// console.log(Count("AbdulAliArafat"))

// Problem 3: Check for Palindrome

function ReadBothWay(str) {

    const reverse = str.split("").reverse().join('')

    return str === reverse
}
// console.log(ReadBothWay('madam'))
// console.log(ReadBothWay('hello'))
// console.log(ReadBothWay('oooo'))
// console.log(ReadBothWay('tatat'))

// Problem 4: Find the Maximum Number

function largestNum(Arrays) {

    return Math.max(...Arrays)
}
// console.log(largestNum([10, 0, 1, 2, 3, 4, 5, 7]))

// Problem 5: Remove Duplicates from an Array

function RemoveDuplicates(Array) {

    return [...new Set(Array)]
}
// console.log(RemoveDuplicates([1,1,1,1,1,13,3,3,3,4,4,4,444]))

// Problem 6: Sum of All Numbers in an Array

function sumArrayNumber(array) {
    let total = 0
    for (let num of array) {
        total = total + num
    }
    return total
}
// console.log(sumArrayNumber([11, 33, 44, 5, 6, 77, 8]))

// Problem 7: Find Even Numbers in an Array

function EventNumber(nums) {
    let eventNum = []
    for (let num of nums) {
        if (num % 2 === 0) {
            eventNum.push(num)
        }
    }
    return eventNum
}
// console.log(EventNumber([1, 3, 45, 56,8,9,6,7, 5, 4, 3, 2, 3]))

// Problem 8: Capitalize First Letter of Each Word

function firstLatterCapial(string) {
    let words = string.split(' ')
    let Capitalize = []
    for (let word of words) {
        if (word.length > 0) {
            Capitalize.push(word[0].toUpperCase() + word.slice(1))
        }
    }
    return Capitalize.join(' ')
}
console.log(firstLatterCapial("abdul ali arafat"))
