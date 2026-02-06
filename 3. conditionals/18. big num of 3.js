function bigNumber(num1, num2, num3) {
    if (num1 > num2 && num1 > num3) {
        let result = num1 + ' is big. first number is big';
        return result;
    }
    else if (num2 > num3) {
        let result = num2 + ' is big';
        return result;
    }
    else {
        let result = num3 + ' is big';
        return result;
    }
}

console.log(bigNumber(10, 20, 30));
console.log(bigNumber(10, 30, 20))
console.log(bigNumber(30, 10, 20))