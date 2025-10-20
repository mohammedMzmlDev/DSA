const singleNumber = (arr) => {
    // Approach 1
    /* let obj = {}
    for (let i = 0; i < arr.length; i++) {
        obj[arr[i]] ? obj[arr[i]]++ : obj[arr[i]] = 1;
    }
    for (let index = 0; index < arr.length; index++) {
        if(obj[arr[index]] == 1){
            return arr[index]
        }
    }
    return 0 */
    // Approach 2 using bitwide XOR
    /* 
    When ever we xor something with 0 it returns val 
    when ever we xor something with val it returns val
    a (xor) 0 = a
    a (xor) a = 0 -> meaning duplicate is removed
    a (xor) b (xor) b (xor) a (xor) c = c -> because a (xor) a = 0 and remains c
    */
    let xor = 0
    for (let i = 0; i < arr.length; i++) {
        xor = xor ^ arr[i]
    }
    return xor
}

console.log(singleNumber([4,1,2,1,2]));
console.log(singleNumber([2,2,1]));
