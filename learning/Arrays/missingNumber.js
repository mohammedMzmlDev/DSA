const missingNumber = (arr) => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i]
    }
    return sum - arr.length * (arr.length + 1) / 2; // formula to calculate sum of n numbers n (n+1) / 2 
}

console.log(missingNumber([1,2,4,5,6])); // 18
