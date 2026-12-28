// 1-> Check of any number appear twice return true

function containsDublication(arr) {
  const temp = new Map();
  for (let i = 0; i < arr.length; i++) {
    if (temp.has(a)) {
      return true;
    }
    temp.set(arr[i], i);
  }
  return false;
}
