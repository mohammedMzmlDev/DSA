const bestTimeToBuySellStock = (arr) => {
    let min = arr[0];
    let minIndex = 0;
    let bestTime = 0;
    for (let i = 0; i < arr.length; i++) {
        if(arr[i] < min){
            min = arr[i];
            minIndex = i
        }
    }
    for (let i = minIndex+1; i < arr.length; i++) {
        if((arr[i] - min) > bestTime){
            bestTime = arr[i] - min
        }
    }
    return bestTime
}

console.log(bestTimeToBuySellStock([7,1,5,3,6,4]));
