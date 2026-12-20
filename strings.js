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
