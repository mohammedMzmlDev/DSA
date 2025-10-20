const findWordContainingCharacter = (arr, x) => {
  let resArr = [];
  for (let i = 0; i < arr.length; i++) {
    // if (arr[i].indexOf(x) != -1) {
    /* if (arr[i].includes(x)) {
      resArr.push(i);
    } */
    for (let j = 0; j < arr[i].length; j++) {
      if (arr[i][j] == x) {
        resArr.push(i);
        break;
      }
    }
  }
  return resArr;
};

// console.log(findWordContainingCharacter(["abc", "bcd", "aaaa", "cbc"], "a"));
console.log(findWordContainingCharacter(["abc", "bcd", "aaaa", "cbc"], "a"));
