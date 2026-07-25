const median = (arr) => {
  const freqList = {};
  //for loop to count the occurrences of each number in the array
  // functions ends if a non number is detected (only numbers can be listed as finite).
  for (let i = 0; i < arr.length; i++) {
    if (!Number.isFinite(Number(arr[i])))
      return `${arr[i]} is not a valid input`;
    else {
      let num = Number(arr[i]);
      freqList[num] === undefined ? (freqList[num] = 1) : freqList[num]++;
    }
  }
  let modeListTracker = [];

  // freqList's key value pairs are converted into an array and sorted to minimze amount of code to write.
  const kv_pairs = Object.entries(freqList).sort((a, b) => a[1] - b[1]);
  // console.log(kv_pairs);

  // the number (key) with a higher frequency (value) is singled out.
  for (let i = 0; i < kv_pairs.length - 1; i++) {
    // console.log(kv_pairs[i + 1][1], kv_pairs[i][1])
    if (kv_pairs[i + 1][1] > kv_pairs[i][1]) {
      modeListTracker = [kv_pairs[i + 1]];
      // console.log(modeListTracker);
    } else {
      //handling instances where there is a tie depending on the iteration of the loop
      if (i === 0) {
        modeListTracker = kv_pairs.slice(0, 2);
      } else modeListTracker.push(kv_pairs[i + 1]);
      // console.log(modeListTracker);
    }
  }

  return modeListTracker.length === 1
    ? Number(modeListTracker[0][0])
    : modeListTracker.map((kv) => Number(kv[0]));
};

module.exports = median;

// console.log(median([ '21', '21','2','1', '22', '3','3','3','3','3','3' ])) <-- test array
