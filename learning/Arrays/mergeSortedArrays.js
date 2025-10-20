const mergeSortedArrays = (arr1, arr2) => {
  // let resArr = [...arr1,...arr2];
  let resArr = [];
  let p1 = 0;
  let p2 = 0;
  while (p1 < arr1.length && p2 < arr2.length) {
    if (arr1[p1] < arr2[p2]) {
      resArr.push(arr1[p1++]);
    } else {
      resArr.push(arr2[p2++]);
    }
  }

  while (p1 < arr1.length) {
    resArr.push(arr1[p1++]);
  }

  while (p2 < arr2.length) {
    resArr.push(arr2[p2++]);
  }

  return resArr;
};

console.log(mergeSortedArrays([1, 3, 5, 7, 9], [2, 4, 6, 8, 10]));
console.log(mergeSortedArrays([8, 4, 5, 6], [9, 1, 3, 6]));
