function negativeOrPossitive(number){
    if(number < 0){
        let result = number + ' is negative';
        return result;
    }
    else if(number === 0){
        let result = number + ' is zero';
        return result;
    }
    else{
        let result = number + ' is positive';
        return result;
    }
}

console.log(negativeOrPossitive(7))
console.log(negativeOrPossitive(0))
console.log(negativeOrPossitive(-7))