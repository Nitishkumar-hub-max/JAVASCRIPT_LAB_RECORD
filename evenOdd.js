let arr = [12, 7, 8, 15, 20, 33, 42];

const evenOdd = (arr) => {

    let even = 0;
    let odd = 0;

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] % 2 == 0) {
            even++;
        }
        else {
            odd++;
        }
    }

    console.log("Even numbers:", even);
    console.log("Odd numbers:", odd);
};

evenOdd(arr);