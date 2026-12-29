// 1-> Check of any number appear twice return true
function containsDublication(arr) {
  const temp = new Map();
  for (let i = 0; i < arr.length; i++) {
    if (temp.has(arr[i])) {
      return true;
    }
    temp.set(arr[i], i);
  }
  return false;
}
// console.log(containsDublication([1, 2, 3, 4, 5, 1])); //true

function removeDuplicates(arr) {
  const temp = new Map();
  for (let i = 0; i < arr.length; i++) {
    if (!temp.has(arr[i])) {
      temp.set(arr[i], i);
    }
  }
  return ([...temp.keys()], temp);
}
// console.log(removeDuplicates([1, 2, 3, 1, 2, 4, 6, 5, 4, 1, 3, 5, 6]));

// 3-> get the frequencies of the values in array
function countFrequencies(arr) {
  const count = new Map();
  for (let i = 0; i < arr.length; i++) {
    count.set(arr[i], (count.get(arr[i]) || 0) + 1);
  }
  return count;
}
// console.log(countFrequencies([1, 2, 1, 2, 1, 4, 1, 5, 4, 5, 6, 2, 6]));

// 4-> find the intersection of two arrays
function intersection(arr1, arr2) {
  const result = new Set();
  const temp1 = new Set();
  for (let i = 0; i < arr1.length; i++) {
    temp1.add(arr1[i]);
  }
  for (let i = 0; i < arr2.length; i++) {
    if (temp1.has(arr2[i])) {
      result.add(arr2[i]);
    }
  }
  return [...result];
}
// console.log(intersection([1, 2, 3, 4, 1, 2], [1, 2, 4, 5, 1]));

// 5-> find the first repeater element

function firstRepeater(arr) {
  temp = new Map();
  for (let i = 0; i < arr.length; i++) {
    if (temp.has(arr[i])) {
      return arr[i];
    }
    temp.set(arr[i], i);
  }
  return null;
}
// console.log(firstRepeater([6, 3, 4, 1, 2]));

//6-> Find the value that appears more than n/2 times. It's guaranteed to exist.
function majorityElement(arr) {
  temp = new Map();
  for (let i = 0; i < arr.length; i++) {
    temp.set(arr[i], (temp.get(arr[i]) || 0) + 1);
  }
  for (const [value, n] of temp) {
    if (n > arr.length / 2) {
      return value;
    }
  }
}
// console.log(majorityElement([1, 2, 1, 2, 1, 2, 1, 2, 1]));
