const balancedStringSplit = (str) => {
  /* let R = 0;
  let L = 0;
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] == "R") R++;
    if (str[i] == "L") L++;
    if (L == R) {
      count++;
      L = 0;
      R = 0;
    }
  }
  return count; */
  let balance = 0;
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] == "R") {
      balance++;
    } else {
      balance--;
    }
    if (balance == 0) count++;
  }
  return count;
};

console.log(balancedStringSplit("RLRRLLRLRL"));
console.log(balancedStringSplit("RLRRRLLRLL"));
