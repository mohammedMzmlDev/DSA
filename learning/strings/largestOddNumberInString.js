const largestOddNumberInString = (str) => {
  /*if (parseInt(str[str.length - 1]) % 2 != 0) {
    return str;
  }
  let maxOdd = 0;
  let num = parseInt(str);
  if (num % 2 != 0) {
    // if num is odd
    return str;
  }
  for (let i = 0; i < str.length; i++) {
    if (str[i] % 2 != 0) {
      if (parseInt(str[i]) > maxOdd) {
        maxOdd = parseInt(str[i]);
      }
      //   Math.max(parseInt(str[i]), maxOdd);
    }
  }
  return maxOdd == 0 ? "" : maxOdd.toString();*/
  // Approach 2
  /* str = str.split("");
  for (let i = str.length - 1; i >= 0; i--) {
    if (parseInt(str[i]) % 2 != 0) {
      return str.slice(0, i);
    }
  }
  return ""; */
  /*str = str.split("");
  for (let i = str.length - 1; i >= 0; i--) {
    if (str[i] % 2 != 0) {
      str = str.slice(0, i + 1);
      return str.join("");
    }
  }
  return "";*/
  let n = str.length - 1;
  while (n >= 0) {
    if (Number(str[n] % 2 == 1)) {
      return str.substring(0, n + 1);
    }
    n--;
  }
  return "";
};

console.log(largestOddNumberInString("52")); // "5" The only non-empty substrings are "5", "2", and "52". "5" is the only odd number.
console.log(largestOddNumberInString("4206")); // "" There are no odd numbers in "4206".
console.log(largestOddNumberInString("10133890")); // "1013389"
console.log(largestOddNumberInString("35427")); // "35427" is already an odd number.
