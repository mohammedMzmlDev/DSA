const fibonacci = (num) => {
  // Approach 1 using recursion
  //   if (num == 0 || num == 1) return num;
  //   return fibonacci(num - 1) + fibonacci(num - 2);
  // Approach 2 : using for loop
  let arr = [0, 1];
  for (let i = 2; i < num; i++) {
    arr[i] = arr[i - 1] + arr[i - 2];
  }
  return arr;
};

console.log(fibonacci(15));
