function divideBy3and5(number){
    if(number %3 ===0 && number%5===0){
        return true;
    }
    else{
        return false;
    }
}
console.log(divideBy3and5(7 ))
console.log(divideBy3and5(15))