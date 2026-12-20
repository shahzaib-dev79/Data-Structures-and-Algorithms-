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
  for (let i = 0; i < str.length; i++) {
    if (
      str[i] == "a" ||
      str[i] == "e" ||
      str[i] == "i" ||
      str[i] == "o" ||
      str[i] == "u"
    )
      count++;
  }
  return count;
}
