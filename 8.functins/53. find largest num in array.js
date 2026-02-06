let numbers = [1,3,5,566,6,73,664];
function findLargestNum(numbers){
    let largest = -Infinity;
    for(let num of numbers){
        if(num > largest){
            largest = num;
        }
    }
    return largest;
}
console.log(findLargestNum(numbers))