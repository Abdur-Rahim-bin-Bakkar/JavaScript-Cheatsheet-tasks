function cal(num1, num2){
    let mult = num1 * num2;
    let minus = num1 - num2;
    let divide = num1 / num2;
    let result = 'mult is : '  +  mult + ' and minus is : ' + minus + ' and divide is : ' + divide;
    return result;
}
console.log(cal(300,40))