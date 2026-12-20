// A string works like read-only array of characters

// let's solve the problems

// 1-> Print each character of the string in new line

function charOfString(str) {
  for (let i = 0; i < str.length; i++) {
    console.log(str[i]);
  }
}

// 2-> count the vowels

function vowelCount(str) {
  let count = 0;
  const vowels = "aeiou";
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) count++;
  }
  return count;
}

// 3-> reverse the string
function reverseString(str) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}

//4-> Check if the string is a palindrome
function palindromeCheck(str) {
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}

console.log(palindromeCheck("bbobb"));
