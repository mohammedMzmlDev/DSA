const linerarSearch = (arr, target) => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == target) {
      return i;
    }
  }
  return -1;
};

const linerarSearchN = (arr, target) => arr.indexOf(target);
console.log(linerarSearchN([4, 9, 1, 0, 2], 0));
