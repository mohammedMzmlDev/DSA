const removeElement = (arr,x) => {
    // Approach 1
    // return arr.filter(el => el != x)
    // Approach 2
    let p = 0;
    for (let i = 0; i < arr.length; i++) {
        if(arr[i] != x){
            arr[p] = arr[i]
            p++
        }
    }
    return arr.slice(0,p);
}

console.log(removeElement([3,2,1,5,3,4,8,3],3)); // OP : 2,1,5,8
