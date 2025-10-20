const reverseString = (arr) => {
    /* for (let i = arr.length; i >= 0; i--) {
        console.log(arr[i]);   
    } */
    // Approach 2
    let x = arr.length - 1;
    for (let i = 0; i < Math.ceil(arr.length/2); i++) {
        let temp = arr[i];
        arr[i] = arr[x];
        arr[x] = temp;
        x--
    }
    return arr
}

console.log(reverseString(['H','E','L','L','O']));
