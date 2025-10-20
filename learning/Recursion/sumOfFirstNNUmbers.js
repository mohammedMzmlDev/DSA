const sumOfFirstNNUmbers = (n) => {
  if (n == 1) return n;
  return n * sumOfFirstNNUmbers(n - 1);
};

console.log(sumOfFirstNNUmbers(5));
