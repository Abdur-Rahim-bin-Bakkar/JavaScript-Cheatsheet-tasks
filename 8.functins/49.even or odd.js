function evenOrOdd(number){
    if(number%2===0){
        let result = number + ' is even number';
        return result;
    }
    else{
        let result = number + ' is odd number';
        return result;
    }
}
console.log(evenOrOdd(8))
console.log(evenOrOdd(5))