

function calculateSum(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
    }

    return sum;
}

console.log("Sum:", calculateSum(arr));
let arr = [10, 20, 30, 40];
