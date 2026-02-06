let numbers = [1,2,3,4,5,6,7,8,9];
let sum = 0;
let result = null;
for(let i = 0; i< numbers.length ; i++){
    sum+=numbers[i]
    result = sum-numbers[i] + " + " + numbers[i] + " = " + sum;
    console.log(result)
}
console.log(sum)

let total = null
for(let i of numbers){
    total = total+i;
    console.log(total)
}