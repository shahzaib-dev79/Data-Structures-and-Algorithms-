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
// console.log(containsDublication([1, 2, 3, 4, 5, 1]));

function removeDuplicates(arr) {
  const temp = new Map();
  for (let i = 0; i < arr.length; i++) {
    if (!temp.has(arr[i])) {
      temp.set(arr[i], i);
    }
  }
  return [...temp.keys()];
}
