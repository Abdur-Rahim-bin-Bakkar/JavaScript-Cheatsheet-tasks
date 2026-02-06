function validNumber(numbers){
    for(let num of numbers){
        if(num <= 9 && num >=0){
            return 'valid'
        }
        else if(num <= '9' && num>='0'){
            return 'valid';
        }
        else{
            return 'invalid'
        }
    }
}
console.log(validNumber("7979"))
console.log(validNumber("rahim"))
console.log('------- ha ha ha etai bastob')
function validNumber2(inputs){
    if(typeof inputs === 'number'){
        return 'valid'
    }
    else{
        return 'invalid'
    }
}
console.log(validNumber2(787887))
console.log(validNumber2("787887"))
console.log(validNumber2('fdfd'))
console.log('------- ha ha ha etai bastob')


function validNumber3(inputs){
    if(!isNaN(inputs)){
        return 'valid'
    }
    else{
        return 'invalid'
    }
}
console.log(validNumber3(7878))
console.log(validNumber3("7878"))
console.log(validNumber3('rahim98798'))
console.log('------- ha ha ha etai bastob')
