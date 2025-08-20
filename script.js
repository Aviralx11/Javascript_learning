//Write a function in JavaScript that takes an array of numbers and returns the sum of all positive numbers in the array.

function sumofPositiveNumbers(numbers){
    let sum = 0;
    for (let i=0; i<numbers.length;i++){
        if (numbers[i] > 0){
            sum += numbers[i]
        }
    }

    return sum;
}

nums = [1,2,3,-1,-2,4]

console.log(sumofPositiveNumbers(nums));

// Write a function in JavaScript that takes a string as input and returns a new string with all the vowels removed.

function vowels(str){
    vowels_list = ['a','e','i','o','u','A','E','I','O','U']
    let newStr = ''
    for (let i=0;i < str.length; i++){
        if(!vowels_list.includes(str[i])){
            newStr += str[i];
        }
    }

    return newStr;
}

str = 'Hi, fc barcelona is playing today';
console.log(vowels(str));

//Write a JavaScript function that takes an array of numbers as input and returns a new array containing only the even numbers. Beginner 🚂
//Do not use built-in methods like filter or forEach.

function findEvenNumbers(numberArray){
    const evenNumbers = []
    for (let i =0;i<numberArray.length;i++){
        if(numberArray[i] % 2==0){
            evenNumbers.push(numberArray[i])
        }
    }

    return evenNumbers
}

numberArray = [1,2,3,4,5,6,7,8,9]
console.log(findEvenNumbers(numberArray))

// to check whether two arrays are equal

function arraysEqual(a,b){
    return Array.isArray(a) && Array.isArray(b) &&
    a.length === b.length &&
    a.every((val, index) => val === b[index]);
}

console.log(arraysEqual([1,2,3],[1,2,3]))


// Reverse each word in a sentence

function reverseWords(sentence){
    newSentence = sentence.split(" ")
    .map(word => word.split("").reverse().join(" "))
    .join(" ");
    return newSentence
}

result = "Its raining today";
console.log(reverseWords(result))

// check palindrome

function isPalindrome(str){
    return str === str.split('').reverse().join('');
}

console.log(isPalindrome('racecar'));


// most frequent item in an array

function mostFrequent(arr){
    let freqMap = {}
    let maxCount = 0;
    let mostFrequentItem;

    for (let item of arr){
        if (freqMap[item]=== undefined){
            freqMap[item] =1;
        }
        else {
            freqMap[item] +=1
        }

        if(freqMap[item] > maxCount){
        maxCount = freqMap[item];
        mostFrequentItem = item;
        }
    }

    

    return mostFrequentItem
}


console.log(mostFrequent([1, 2, 2, 3, 3, 3, 4])); 