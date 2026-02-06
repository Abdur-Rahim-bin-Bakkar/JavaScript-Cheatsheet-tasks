function canIVoot(age){
    if(age >= 18){
        let result = 'your age is : ' + age + ", so you can voot";
        return result;
    }
    else{
        let result = 'your age is : ' + age + ", so you can't voot";
        return result;
    }
}

console.log(canIVoot(12));
console.log(canIVoot(19))