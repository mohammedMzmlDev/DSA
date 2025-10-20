const maxConsecutiveOnes = (arr) => {
    let maxCount = 0;
    let carryCount = 0;
    for (let i = 0; i < arr.length; i++) {
        if(arr[i] == 1){
            carryCount++
        }else{
            carryCount = 0;
        }
        if(carryCount > maxCount){
            maxCount = carryCount;
        }
    }
    return maxCount;
}

console.log(maxConsecutiveOnes([1,0,0,1,1,1,0,0,1,1,1,1,1,1,1]));
