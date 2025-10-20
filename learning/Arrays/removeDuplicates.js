const removeDuplicates = (arr) => {
    // Approach 1 : elements can be in any order
    /*let cS = [];
    for (let i = 0; i < arr.length; i++) {
        if(!cS.includes(arr[i])){
            cS.push(arr[i])
        }
    }
    return cS*/
    // Approach 2 : will word only for array in orders asc order
    let x = 0;
    for (let i = 0; i < arr.length; i++) {
        if(arr[x] < arr[i]){
            arr[x+1] = arr[i]
            x++
        }
    }
    // return arr
    return arr.slice(0,x+1)
}

console.log(removeDuplicates([1,2,1,4,3,4,4,3,3]));

