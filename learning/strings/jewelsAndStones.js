const jewelsAndStones = (jewels, stones) => {
  let count = 0;
  let jws = new Set();
  for (let j = 0; j < jewels.length; j++) {
    jws.add(jewels[j]); // set will not add duplicate elements
  }
  for (let s = 0; s < stones.length; s++) {
    // Approach 1
    /* if (jewels.includes(stones[s])) {
      count++;
    } */
    // Approach 2
    if (jws.has(stones[s])) {
      count++;
    }
  }
  return count;
};

const removeDuplicates = (arr) => {
  let uniqueSet = new Set();
  for (let i = 0; i < arr.length; i++) {
    uniqueSet.add(arr[i]);
  }
  return uniqueSet.size;
};
console.log("ans", removeDuplicates([1, 2, 3, 3, 5, 1, 1]));

console.log(jewelsAndStones("aA", "aAAbbbb"));
console.log(jewelsAndStones("z", "ZZ"));
