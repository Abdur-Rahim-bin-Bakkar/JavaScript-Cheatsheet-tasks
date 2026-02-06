let numbers1 = [2,345,5,6,87,45,8,5,3,6767,3,346767,84,545];
let largest = -Infinity;
let smallNumber = Infinity;

function smOrLarge(numbers){
    for(let i of numbers){
    if(i> largest){
        largest = i;
    }
    if(i<smallNumber){
        smallNumber =i;
    }
}
}
smOrLarge(numbers1);
console.log(largest,smallNumber)