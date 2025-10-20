const binarySearch = (arr, target) => {
  let p1 = 0;
  let p2 = arr.length - 1;
  let mid = 0;
  while (
    arr[mid] != target ||
    arr[mid] != p1 ||
    arr[mid] != p2 ||
    p1 < p2 ||
    p2 < p1 ||
    p1 !== p2
  ) {
    mid = Math.floor((p1 + p2) / 2);
    if (arr[mid] == target) return mid;
    if (arr[p1] == target) return p1;
    if (arr[p2] == target) return p2;
    if (p1 == p2) return -1;
    if (mid == p1) return -1;
    if (mid == p2) return -1;
    if (target < arr[mid]) {
      p2 = mid - 1;
    } else {
      p1 = mid + 1;
    }
  }
  return -1;
};

console.log(binarySearch([-1, 0, 3, 5, 9, 12], 9));
console.log(binarySearch([-1, 0, 3, 5, 9, 12], 2));
console.log(binarySearch([2, 5], 0));
