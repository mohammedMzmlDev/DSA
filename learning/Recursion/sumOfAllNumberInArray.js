let arr = [5, 3, 2, 0, 1];
let sum = 0;
const sumOfAllNumberInArray = (len) => {
  if (len == 0) return arr[0];
  return arr[len] + sumOfAllNumberInArray(len - 1);
};

console.log(sumOfAllNumberInArray(arr.length - 1));
