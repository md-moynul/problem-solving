
// 01. Check if a Year is a Leap Year

/**
 * @param {number} year
 * @return {boolean}
 */
function isLeapYear(year) {
    if(typeof year !== "number"){
        return
    }
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return true;
    } else {
        return false;
    }
}
// 02. Generate Fibonacci Sequence Up to N Terms

/**
 * @param {number} n
 * @return {number[]}
 */
function generateFibonacci(n) {
    if(typeof n !== "number"){
        return
    }
   if(n === 0){
    return []
   }else if(n === 1){
    return [0]
   }else if(n === 2){
    return [0,1]
   }
    const returnArr = [0, 1]
    let preius = 0;
    let current = 1;
    for (let i = 0; i < n - 2; i++) {
        returnArr.push(preius + current)
        let preivusLoop = preius
        preius = current;
        current += preivusLoop

    }
    return returnArr
}
// 03. Calculate the Greatest Common Divisor (GCD)
/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function findGCD(a, b) {
    if(typeof a !== "number" || typeof a !== "number" ){
        return
    }
    let GCDOfA = []
    let GCDOfB = []
    for (let i = 1; i <= a; i++) {
        if (a % i === 0) {
            GCDOfA.push(i)
        }

    }
    for (let j = 1; j <= b; j++) {
        if (b % j === 0) {
            GCDOfB.push(j)
        }

    }
    let gcd = 1;
    for (let k = 0; k < GCDOfA.length; k++) {
        let item = GCDOfA[k];
        if (GCDOfB.includes(item)) {
            gcd = item;
        }
    }
    return gcd
}

// 04. Calculate the Least Common Multiple (LCM)
/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
function findLCM(a, b) {
    if (typeof a !== "number" || typeof b !== "number") {
        return
    }
    if (a === 0 || b === 0) {
        return 0
    }
    const gcd = findGCD(a, b);
    return (a * b) / gcd;
}


// 05. Check if a Number is Prime

/**
 * @param {number} num
 * @return {boolean}
 */
function isPrime(num) {
    if(typeof num !== "number"){
        return
    }
    if (num <= 1) return false;
    for (let i = 2; i < num; i++) {
        if (num % i == 0) {
            return false
        }
    }
    return true
}

// 06. Merge Two Sorted Arrays into One Sorted Array
/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
function mergeSortedArrays(arr1, arr2) {
    const merged = [];
    let i = 0;
    let j = 0;

    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            merged.push(arr1[i]);
            i++;
        } else {
            merged.push(arr2[j]);
            j++;
        }
    }
    while (i < arr1.length) {
        merged.push(arr1[i]);
        i++;
    }
    while (j < arr2.length) {
        merged.push(arr2[j]);
        j++;
    }

    return merged;
}
// 07. Find the Median of an Unsorted Array
/**
 * @param {number[]} nums
 * @return {number}
 */
function findMedian(nums) {
    const shoredArr = nums.sort((a, b) => a - b)
    const n = shoredArr.length;
    if (n % 2 === 1) {
        return shoredArr[Math.floor(n / 2)];
    } else {

        const mid1 = shoredArr[(n / 2) - 1];
        const mid2 = shoredArr[n / 2];
        return (mid1 + mid2) / 2;
    }
}


// 08. Find the Second Largest Number in an Array
/**
 * @param {number[]} nums
 * @return {number|null}
 */
function findSecondLargest(nums) {
    function findLargest(arr) {
        let Largest = arr[0];
        for (let i = 1; i < arr.length; i++) {
            if (Largest < arr[i]) {
                Largest = arr[i]
            }
        }
        return Largest
    }

    const fastLargest = findLargest(nums)
    const removedFastLargestarr = nums.filter(n => n !== fastLargest)
    return findLargest(removedFastLargestarr)
}

// 09. Find Most Frequent Element (Mode) in an Array

/**
 * @param {Array} arr
 * @return {*}
 */
function findMode(arr) {
    const arrObj = {}
    for (let i = 0; i < arr.length; i++) {
        let num = arr[i]
        if (num in arrObj) {
            arrObj[num]++
        } else {
            arrObj[num] = 1
        }

    }
    const keys = Object.keys(arrObj);
    let maxCount = 0;
    let mode = null;
    for (let j = 0; j < keys.length; j++) {
        if (arrObj[keys[j]] > maxCount) {
            maxCount = arrObj[keys[j]]
            mode = Number(keys[j])
        }

    }
    return mode
}

/**
 * @param {string[]} arr
 * @return {string[]}
 */
function naturalSort(arr) {

    function getChunks(str) {
        let chunks = [];
        let currentChunk = "";
        let isDigit = false;

        for (let i = 0; i < str.length; i++) {
            let char = str[i];
            let charIsDigit = char >= '0' && char <= '9';

            if (i === 0) {
                isDigit = charIsDigit;
                currentChunk += char;
            } else if (charIsDigit === isDigit) {
                currentChunk += char;
            } else {
                chunks.push(isDigit ? Number(currentChunk) : currentChunk);
                currentChunk = char;
                isDigit = charIsDigit;
            }
        }
        if (currentChunk !== "") {
            chunks.push(isDigit ? Number(currentChunk) : currentChunk);
        }
        return chunks;
    }


    function compare(a, b) {
        let chunksA = getChunks(a);
        let chunksB = getChunks(b);
        let len = chunksA.length < chunksB.length ? chunksA.length : chunksB.length;

        for (let i = 0; i < len; i++) {
            let itemA = chunksA[i];
            let itemB = chunksB[i];

            if (itemA !== itemB) {

                if (typeof itemA === 'number' && typeof itemB === 'number') {
                    return itemA - itemB;
                }
                return itemA > itemB ? 1 : -1;
            }
        }
        return chunksA.length - chunksB.length;
    }

    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (compare(arr[j], arr[j + 1]) > 0) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    return arr;
}

