function numBigOrSmall(number){
    if(number === 100){
        let result = number + ' is equal to 100';
        return result;
    }
    else if(number < 100){
        let result = number + ' is less then 100';
        return result;
    }
    else{
        let result = number + ' is gater then 100';
        return result;
    }
}

console.log(numBigOrSmall(7))
console.log(numBigOrSmall(100))
console.log(numBigOrSmall(107))
console.log('------------------------ ha ha ha etai bastob')