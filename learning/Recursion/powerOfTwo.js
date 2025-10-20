const powerOfTwo = (n) => {
  if (n == 1) {
    return true;
  } else if (n < 1) {
    return false;
  } else return powerOfTwo(n / 2);
};
const fibonacci = (n) => {
  if (n == 0 || n == 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
};

// console.log(powerOfTwo(16));
// console.log(powerOfTwo(17));
// console.log(powerOfTwo(15));
// console.log(powerOfTwo(1));

console.log(fibonacci(5));

const fibGenerator = (n) => {
  if (n == 0 || n == 1) return [n];
  let arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr[i] = arr[i - 1] + arr[i - 2];
  }
  return arr;
};

console.log(fibGenerator(1));
