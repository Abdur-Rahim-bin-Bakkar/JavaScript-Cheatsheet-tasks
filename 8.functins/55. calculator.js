function add(num, num2) {
    return num + num2;
}
function minus(num, num2) {
    return num - num2;
}
function multi(num, num2) {
    return num * num2;
}
function divide(num,num2){
    return num/num2;
}
function mudolo(num,num2){
    return num%num2;
}


function calculator(num,num2,instructin){
    if(instructin === 'add'){
        return add(num,num2)
    }
    else if(instructin === 'minus'){
        return minus(num,num2);
    }
    else if(instructin === 'divide'){
        return divide(num,num2)
    }
    else if(instructin ==='multi'){
        return multi(num,num2);
    }
    else if(instructin ==='mudolo'){
        return mudolo(num,num2)
    }
    else{
        return 'only + - * / % can do'
    }
}

console.log(calculator(33,10,'add'))
console.log(calculator(33,10,'minus'))
console.log(calculator(33,10,'multi'))
console.log(calculator(33,10,'divide'))
console.log(calculator(33,10,'mudolo'))