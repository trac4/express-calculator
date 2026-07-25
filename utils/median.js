const median = (arr) => {
    const length = arr.length
    for (let i = 0; i < arr.length; i++) {
        //functions ends if a non number is detected (only numbers can be listed as finite). 
        if (!Number.isFinite(Number(arr[i]))) return `${arr[i]} is not a valid input`
        else arr[i] = Number(arr[i])
    }

    //array is sorted to easily locate the median
    const sortedArr = arr.sort((a,b) => a-b)
    return (length % 2 !== 0) ? sortedArr[(length - 1) / 2] : 
    (sortedArr[length / 2] + sortedArr[length / 2 - 1]) / 2
}

module.exports = median


// console.log(median([ '1', '23','4','3', '47','34' ])) <-- test array