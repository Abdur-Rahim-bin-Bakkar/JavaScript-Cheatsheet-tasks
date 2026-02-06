let numbers = [12,347,5,6,77];
let numbers2 = [192,34,5,76,77];
let numbers3 = [12,349,5,69,76];
function sums(numbers){
    let sum =0;
    for(let i of numbers){
        sum +=i;
    }
    return sum;
}

console.log(sums(numbers))
console.log(sums(numbers2))
console.log(sums(numbers3))