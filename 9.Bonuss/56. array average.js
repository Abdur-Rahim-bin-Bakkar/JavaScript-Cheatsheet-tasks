let numbers = [1, 2, 3,6];
function average(numbers) {
    let sum = 0;
    let size = numbers.length;
    for (let num of numbers) {
        sum += num;
    }
    let average = sum / size;
    return average;
}
console.log(average(numbers))