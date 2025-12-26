// 1-Analyze the code below, write the output
// and explain why.

let x = 5;
function outer() {
  let x = 10;
  if (true) {
    let x = 20;
    console.log(x);
  }
  console.log(x);
}
outer();
console.log(x);

// OUTPUT >> first  >> 20 cuz the condition and the scope
//        >> second >> 10 cuz of the scope of the function
//        >> third  >> 5  is the normal one

/****************************************************************/

// 2-What happens when this code runs?
// Explain step by step.
// How would the behavior change if
// “var” were replaced with “let”?

test();
function test() {
  console.log(a);
  var a = 10;
}

// it will output undefined (the default value in the creation phase in the JS Engine) cuz var can be called before declared which is the normal behaviour on the other hand let will cuase a referrance error

/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/

// 3-Guess the output and explain why :
// console.log(0 || "JS" && null || "Done
// ");

//  >> the is like falsy (0) || falsy (null) becuase and will output the first falsy it will found and (null) is falsy so what we got now is  falsy || falsy || "Done"
// and Done is truthy Value  so (||) will bring the first truthy value

/**************************************************************************/

// 4-Given:
// Create a new array that includes `4`
// Without mutating the original array.
const arr = [1, 2, 3];
let copy = Array.from(arr);
copy.push(4);

/*********************************************************************/

// 5-Write a function that:
// Takes an array of numbers
// Returns the first duplicated value
// Returns
// `
// null` if no duplicates exist
// Example:
// [3, 1, 4, 1, 5] → 1

function checkDuplication(x) {
  const repeated = [];
  let notRepeated = new Set();
  if (Array.isArray(x)) {
    for (let i of x) {
      if (!notRepeated.has(i)) {
        notRepeated.add(i);
      } else {
        repeated.push(i);
      }
    }

    return repeated.length === 0 ? null : repeated[0];
    // تعمدت اخلى كل المتكرر مش بس اول واحد عشان ال accessibility بعد كدا
  }
}
log(checkDuplication(a));

/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/
// 6-Write a function that:
// Takes a sentence
// Removes extra spaces
// Capitalizes the first letter of each
// word
// Example:
// “hello world js” → “Hello World Js”

function capitalizeFirstLetter(paramSentence) {
  // String is immutable so can't be edited directly
  let arr = paramSentence.trim().split(" ");
  let arrLen = arr.length;

  for (let i = 0; i < arrLen; i++) {
    arr[i] = arr[i].at(0).toUpperCase() + arr[i].slice(1);
  }
  arr = arr.join(" ");

  return arr;
}

/***************************************************************************/
// 7-Write a function that validates an email
// string.
// Rules:
// Must contain `@`
// Must end with com or.net
// Return  true or false.

function checkValidity(email) {
  let healthCheck = /.+@.+(\.com|\.net)$/;
  return healthCheck.test(email);
}

log(checkValidity("dfdsf@csd.com"));

/*^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^*/

// 8- Analyze the code and write the
// output.
function counter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
const c1 = counter();
console.log(c1());
console.log(c1());

//  1
//  2
// const c1 = counter();  count = 0 مره واحده بس في الاول
// these is cuz of the closure the returned fn has access on the count
// which will increase it by 1  *every Call* وبقت 2 لانها حافظت على القيمه

/********************************************************************/

// 9- Given :
// Using **only array built‐in methods**
// (no loops):
// Remove duplicates
// Remove numbers less than
// `5`
// Sort the result ascending

const test = [7, 2, 5, 2, 9, 1, 5];
const answer = [...new Set(test)].filter((x) => x > 5).sort((a, b) => a - b);

/*&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&*/

// 10-Write a function that:
// Accepts any number of
// arguments
// Returns their sum
// Ignores non‐number values

function sum(...args) {
  let total = 0;
  const num = args.filter((x) => Number(x));
  log(num);
  for (const z of num) {
    total += z;
  }
  return total;
}

/*###############################################################################*/
// 11- Write a function that:
// Takes a string
// Finds the most repeated character
// Ignores spaces & Case insensitive
// Example:
// "JavaScript is awesome " → " a

function whatRepeatedMost(stringSentence) {
  let str = stringSentence.replaceAll(" ", "").toLowerCase();

  let maxTimeRepeated = 0;
  let mostRepeatedLetter = "";

  for (let i = 0; i < str.length; i++) {
    let currentLetter = str[i];

    let howMany = str.match(new RegExp(currentLetter, "g")).length;

    if (howMany > maxTimeRepeated) {
      maxTimeRepeated = howMany;
      mostRepeatedLetter = currentLetter;
    }
  }
  return console.log(mostRepeatedLetter);
}

// لاموخذا بس دى طلعت عينى

/*******************************************************************************************/
// 12-Write a function that:
// Takes a sentence string
// Returns the longest word
// Ignores spaces & Case insensitive
// Example:
// " I love JavaScript programming
// " →
// "
// programming
// "

function biggerWord(word) {
  let scanedSentece = word.trim().split(" ");
  let biggerWord = "";
  let currentWordLength = 0;
  for (let i = 0; i < scanedSentece.length; i++) {
    if (scanedSentece[i].length > currentWordLength) {
      currentWordLength = scanedSentece[i].length;
      biggerWord = scanedSentece[i];
    }
  }

  return biggerWord;
}

/*&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&*/

// 15- Write a function that:
// Takes a string
// Returns the reversed string
// * Do NOT use
// `
// reverse()`
// Example:"hello " → " olleh"

function reversedWord(word) {
  let reversed = "";
  for (let i = word.length - 1; i >= 0; i--) {
    reversed += w[i];
  }

  return reversed;
}

/*_____________________________________________________________________________________*/

// 16-Write a function that:
// Takes an array of numbers
// Returns the Max Diff between 2
// elements
// * Do not use
// `Math.max
// `
// or
// `Math.min
// `
// Example: [5, 1, 9, 3] → 8 “9-1=8"
function maxDiff(arrOfNumbers) {
  let len = arrOfNumbers.length;

  let maxArrNum = arrOfNumbers[0],
    minArrNum = arrOfNumbers[0];

  // Finding the max possible num
  for (let i = 0; i < len; i++) {
    if (arrOfNumbers[i] > maxArrNum) {
      maxArrNum = arrOfNumbers[i];
    }
  }

  // Finding the min possible num
  for (let i = 0; i < len; i++) {
    if (arrOfNumbers[i] < minArrNum) {
      minArrNum = arrOfNumbers[i];
    }
  }

  return maxArrNum - minArrNum;
}

/*_____________________________________________________________________________*/

// 17- Write a function that:
// Takes an array of numbers
// Returns an object with 2 keys:
// even & odd
// Example:
// [1,2,3,4,5] → { even: [2,4], odd: [1,3,5] }

function oddAndEven(arrOfNum) {
  const allnumbers = {
    even: [],
    odd: [],
  };

  for (let i = 0; i < arrOfNum.length; i++) {
    if (arrOfNum[i] % 2 === 0) {
      allnumbers.even.push(numbers[i]);
    } else {
      allnumbers.odd.push(numbers[i]);
    }
  }

  return allnumbers;
}

/*###################################################################################*/

// 18-Guess The Output :
// let x = 5;
// console.log(x++);  5 بس ذود عليها واحد لحد ماستخدمها تاني
// console.log(++x); 7  لان هنا زود الاول على 6 واحد بقات 7  وبعدين اطبع

/*****************************************************************************/
// 19- Write a function that:
// validates a strong password.
// Rules:
// 1.Minimum 8 characters
// 2.At least 1 uppercase letter & 1
// lowercase letter & 1 digit
// 3.At least one special character (e.g.,
// !@#$%^&*)

function checkPassword(userPassword) {
  const stricted =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

  return stricted.test(userPassword)
    ? "Didn't Meet Expectations"
    : "Meets The Expectations";
}

/******************************************************************/

// 20- Guess The Output :
// console.log('Start');
// setTimeout(() => console.log('Timeout 1'), 0);
// Promise.resolve().then(()=>console.log('Promise 1'));
// console.log('End');

// النتيجه

// Start
// End
// Promise 1
// Timeout 1

// عشان ال promise ليه الاولويه
