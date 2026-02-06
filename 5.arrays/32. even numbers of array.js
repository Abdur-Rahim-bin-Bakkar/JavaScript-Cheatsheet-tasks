let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = [];
for (let i of numbers) {
    if (i % 2 === 0) {
        evenNumbers.push(i)
    }
}
console.log(evenNumbers);


let evenNumbers2 = [];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        evenNumbers2.push(numbers[i])
    }
}
console.log(evenNumbers2)


let evenNumbers3 = [];
for (let i = 0; i < numbers.length; i++){
    if(numbers[i]%2!==0){
        continue;
    }
    evenNumbers3.push(numbers[i])
}
console.log(evenNumbers3)