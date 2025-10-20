/* const mergeSort = (arr) => {
  if (arr.length < 1 || arr.length == 1) return arr;
  return mergeTwoSortedArrays(
    mergeSort(arr.slice(0, arr.length / 2)),
    mergeSort(arr.slice(arr.length / 2))
  );
};

const mergeTwoSortedArrays = (arr1, arr2) => {
  let p1 = (p2 = 0);
  let resArr = [];
  while (p1 < arr1.length && p2 < arr2.length) {
    if (arr1[p1] < arr2[p2]) {
      resArr.push(arr1[p1++]);
    } else {
      resArr.push(arr2[p2++]);
    }
  }

  while (p2 < arr2.length) {
    resArr.push(arr2[p2++]);
  }
  while (p1 < arr1.length) {
    resArr.push(arr1[p1++]);
  }
  return resArr;
};

console.log(mergeSort([8, 4, 5, 6, 9, 1, 3, 6]));
console.log(mergeTwoSortedArrays([4, 5, 6, 8], [1, 3, 6, 9]));
console.log(mergeSort([6, 5, 7, 8, 4, 9, 3, 1, 2, 10]));
 */

const mergeSort = (arr) => {
  if (arr.length < 1 || arr.length == 1) return arr;
  return mergeTwoSortedArrays(
    mergeSort(arr.slice(0, arr.length / 2)),
    mergeSort(arr.slice(arr.length / 2))
  );
};

const mergeTwoSortedArrays = (arr1, arr2) => {
  let p1 = (p2 = 0);
  let resArr = [];
  while (p1 < arr1.length && p2 < arr2.length) {
    if (arr1[p1] < arr2[p2]) {
      resArr.push(arr1[p1++]);
    } else {
      resArr.push(arr2[p2++]);
    }
  }
  while (p2 < arr2.length) {
    resArr.push(arr2[p2++]);
  }
  while (p1 < arr1.length) {
    resArr.push(arr1[p1++]);
  }
  return resArr;
};

console.log(mergeSort([6, 5, 7, 8, 4, 9, 3, 1, 2, 10]));
