// An array stores values in order. Each value has a position called an index, which starts at 0.

//array declaration and initialization

const myArray = [7, 5, 4];

// now we are going to perform multiple tasks from easy to hard level
//Task no 1
//Print all Elements one per line

for (let i = 0; i < myArray.length; i++) {
  console.log(myArray[i]);
}
//that was an easy task
// now lets get started with second task
// Find the sum of all elements.
let sum = 0;
for (let i = 0; i < myArray.length; i++) {
  sum += myArray[i];
}
console.log(sum);

//Third problem
//Find the largest number in the array

let largestNumber = myArray[0];
for (let i = 0; i < myArray.length; i++) {
  if (myArray[i] > largestNumber) {
    largestNumber = myArray[i];
  }
}
//Forth problem
//Find the number fo Even numbers in the array

let numOfEvenNums = 0;
for (let i = 0; i < myArray.length; i++) {
  if (myArray[i] % 2 == 0) {
    numOfEvenNums++;
  }
}
// Fifth Problem
// search for a value and return its index, or -1 if it isn't there.

function findIndex(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}

//Sixth Problem
// Reverse the array without creatign another array

function reversingArray(arr) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;

    left++;
    right--;
  }
  return arr;
}

//seventh Problem
//finding the second largest number in the array

function secondLargestNumber(arr) {
  let largest = -Infinity;
  let second = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      second = largest;
      largest = arr[i];
    } else if (arr[i] > second && arr[i] < largest) second = arr[i];
  }
  return second === -Infinity ? -1 : second;
}

//eighth task
// moving zeros of the array to the end the of the array with out changing the order of the array

function moveZeros(arr) {
  let pos = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] != 0) {
      arr[pos] = arr[i];
      pos++;
    }
  }
  for (let i = pos; i < arr.length; i++) {
    arr[i] = 0;
  }
  return arr;
}

//ninth problem
// find two numbers that add up to a target

function findingSumNumbers(arr, target) {
  for (let i = 0; i < arr.length - 1; i++) {
    let j = arr[i + 1];
    for (j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] == target) {
        return [i, j];
      }
    }
  }
  return -1;
}

//other solution to this problem using Map method

function findingSumNumbersUsingMap(arr, target) {
  const seen = new Map();
  for (let i = 0; i < arr.length; i++) {
    const needed = target - arr[i];
    if (seen.has(needed)) {
      return [seen.get(needed), i];
    }
    seen.set(arr[i], i);
  }
  return -1;
}

//problem no 10
//find the largest subarray sum

function largestSubArray(arr) {
  let maxSum = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    let currentSum = 0;
    for (let j = i; j < arr.length; j++) {
      currentSum += arr[j];
    }
    if (currentSum > maxSum) maxSum = currentSum;
  }
  return maxSum;
}

//Smart Solution to Solve this probem
function maxSubarraySum(arr) {
  let currentSum = arr[0];
  let maxSum = arr[0];

  for (let i = 1; i < arr.length; i++) {
    currentSum = Math.max(arr[i], currentSum + arr[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}
