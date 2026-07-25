const average = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        //functions ends if a non number is detected (only numbers can be listed as finite). 
        if (!Number.isFinite(Number(arr[i]))) return `${arr[i]} is not a valid input`
        else arr[i] = Number(arr[i])
    }

    return arr.reduce((sum,nextVal) => sum += nextVal) / arr.length
}

module.exports = average

// console.log(average([ '1', '23434734e' ])) <-- test array
