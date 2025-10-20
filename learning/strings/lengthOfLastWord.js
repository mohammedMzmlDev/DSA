/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function (s) {
  // Approach 1
  // let arr = s.split(" ").filter(el => el);
  // return arr[arr.length - 1].length
  // Approach 2
  //   s = s.trim(); // this will remove spaces in start and end
  //   s = s.split(" ");
  //   return s[s.length - 1].length;
  // Approach 3
  /*s = s.trim();
  let wCount = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    if (s[i] == " ") {
      return wCount;
    } else {
      wCount++;
    }
  }
  return wCount;*/
  // Approach 4 without using trim and split
  /*let strLen = s.length - 1; // because string count starts from 0

  //   while (s[strLen] == " ") {
  while (true) {
    if (s[strLen] == " ") {
      strLen--;
    } else {
      break;
    }
  }
  let wCount = 0;
  for (let i = strLen; i >= 0; i--) {
    if (s[i] == " ") {
      return wCount;
    } else {
      wCount++;
    }
  }
  return wCount;*/
  // Approach 5
  let strLen = s.length - 1;
  let wCount = 0;
  while (strLen >= 0) {
    if (s[strLen] == " ") {
      strLen--;
    } else {
      strLen--;
      wCount++;
      if (s[strLen] == " " || !s[strLen]) break;
    }
  }
  return wCount;
};

console.log(lengthOfLastWord("Hello World"));
console.log(lengthOfLastWord("   fly me   to   the moon  "));
console.log(lengthOfLastWord("a"));
