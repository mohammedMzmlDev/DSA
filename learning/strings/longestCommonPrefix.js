const longestCommonPrefix = (arr) => {
  /*if (arr.length == 1) return arr[0].substring();
  let x = 0;
  while (x <= arr[0].length) {
    for (let i = 1; i < arr.length; i++) {
      // console.log(arr[i][x]);
      // console.log(arr[0][x]);

      if (arr[0][x] != arr[i][x]) {
        return arr[0].substring(0, x);
      } else if (x == arr[0].length) {
        return arr[0].substring(0, x);
      }
    }
    x++;
  }
  return "";*/
  /*if (arr.length == 0) return "";
  if (arr.length == 1) return arr[0].substring();
  let x = 0;
  while (x <= arr[0].length) {
    for (let i = 1; i < arr.length; i++) {
      if (arr[0][x] != arr[i][x]) {
        return arr[0].substring(0, x);
      } else {
        return arr[0].substring(0, x);
      }
    }
    x++;
  }
  return "";*/

  let x = 0;
  while (x <= arr[0].length) {
    // console.log(arr[0][x]);
    for (let i = 1; i < arr.length; i++) {
      if (arr[0][x] != arr[i][x]) {
        return arr[0].substring(0, x);
      } else if (x == arr[0].length) {
        return arr[0].substring(0, x);
      }
    }
    x++;
  }
};

console.log(longestCommonPrefix(["flower", "flow", "flight"]));
// console.log(longestCommonPrefix(["flower", "flow", ""]));
// console.log(longestCommonPrefix(["dog", "racecar", "car"]));
// console.log(longestCommonPrefix(["a"]));
console.log(longestCommonPrefix(["flower", "flower", "flower", "flower"]));
