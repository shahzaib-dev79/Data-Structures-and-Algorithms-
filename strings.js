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

// console.log(palindromeCheck("bbobb"));

//5-> Check if two stringsa re anagram
function checkAnagram(str1, str2) {
  if (str1.length != str2.length) return false;
  temp1 = new Map();
  temp2 = new Map();

  for (let i = 0; i < str1.length; i++) {
    temp1.set(str1[i], (temp1.get(str1[i]) || 0) + 1);
    temp2.set(str2[i], (temp2.get(str2[i]) || 0) + 1);
  }
  for (const [letter, n] of temp1) {
    if (temp2.get(letter) !== n) return false;
  }
  return true;
}

// console.log(checkAnagram("aannss", "ssaanwsn"));

//6-> get the first non repeating character of the string

function nonRepeatingChar(str) {
  const count = new Map();
  for (let i = 0; i < str.length; i++) {
    count.set(str[i], (count.get(str[i]) || 0) + 1);
  }
  for (const [letter, n] of count) {
    if (n === 1) {
      return letter;
    }
  }
  return null;
}
// console.log(nonRepeatingChar("aakltbsa"));

//7-> get the most frequent number in the string

function mostFrequentChar(str) {
  const count = new Map();
  let bestCount = { num: 0, val: null };
  for (let i = 0; i < str.length; i++) {
    count.set(str[i], (count.get(str[i]) || 0) + 1);
  }
  for (const [letter, n] of count) {
    if (n > bestCount.num) {
      bestCount.num = n;
      bestCount.val = letter;
    }
  }
  return bestCount.val;
}
// console.log(mostFrequentChar("aakltasd"));

//8-> longest substring without repeating the character
function nonRepeatingSubString(str) {
  let left = 0;
  let maxLength = 0;
  const temp = new Set();

  for (let right = 0; right < str.length; right++) {
    while (temp.has(str[right])) {
      temp.delete(str[left]);
      left++;
    }
    temp.add(str[right]);
    maxLength = Math.max(maxLength, right - left + 1);
  }
  return maxLength;
}

console.log(nonRepeatingSubString("Hellothis"));

//9-> bracket validation
function isValid(str) {
  const stack = [];
  const pairs = { ")": "(", "]": "[", "}": "{" };

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];

    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else {
      if (stack.pop() !== pairs[ch]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

//10 ->find the longest palindrome
function longestPalindrome(str) {
  let start = 0;
  let maxLen = 0;

  function expand(left, right) {
    while (left >= 0 && right < str.length && str[left] === str[right]) {
      left--;
      right++;
    }
    // the loop overshoots by one step on each side
    const len = right - left - 1;
    if (len > maxLen) {
      maxLen = len;
      start = left + 1;
    }
  }

  for (let i = 0; i < str.length; i++) {
    expand(i, i); // odd length, e.g. "aba"
    expand(i, i + 1); // even length, e.g. "abba"
  }

  return str.slice(start, start + maxLen);
}
