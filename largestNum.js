let arr = [12, 45, 23, 67, 9];
let largest=arr[0];
function largestNumber(arr){
    for(let i=0;i<arr.length;i++){
        if(arr[i]>largest){
            largest=arr[i];
        }
        
    }
    return largest;

}
console.log("largest number="+largestNumber(arr));