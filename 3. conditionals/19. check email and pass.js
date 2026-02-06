function checkEmailandPassword(email, password){
    //errors:
    let emailError = [];
    let passwordError = [];
    

    //gmail:
    let emailSize = email.length;
    let haveGamailLastPart = false;
    let havenumberIngmail = false;
    let havestringInEmail = false;

    //password:
    let passwordSize = password.length;
    let haveSpaceInPass = false;
    let havenumberInPass = false;
    let haveStrInPass = false;
    

    
    
    //pass size:  
    if(passwordSize < 8){
        passwordError.push('your pass word is very low')
    }
    for(let pass of password){
        if(pass === ' '){
            haveSpaceInPass = true;
        }
        if(pass >= '0' && pass <= '9'){
            havenumberInPass = true;
        }
        if(pass >= 'a' && pass <= 'z'){
            haveStrInPass = true;
        }
    }
    if(!haveSpaceInPass){
        passwordError.push('place add a space in your pass')
    }
    if(!havenumberInPass){
        passwordError.push('place add a number in you password ')
    }
    if(!haveStrInPass){
        passwordError.push('place add some string in your pass')
    }


    //email:
    if(emailSize < 17){
        emailError.push('your email size is very small')
    }
    if(!email.endsWith('@gmail.com')){
         emailError.push('pleas add @gmail.com at last')
    }
    for(let i of email){
        if(i >= 'a' && i <= 'z'){
           havestringInEmail = true;
        }
        if(i >= '0' && i <= '9'){
            havenumberIngmail =true;
        }
        if(i === " "){
            emailError.push('have space in your email')
        }
    }
    if(!havestringInEmail){
        emailError.push('place add string in your email');
    }
    if(!havenumberIngmail){
        emailError.push('place add number in your email')
    }
   


    let  finalError = passwordError.concat(emailError)
    
    let finalResult = finalError.length ===0;
    return {valid:finalResult, finalError}

}


console.log(checkEmailandPassword('rahim4061@gmail.com','rahim 4061'))































// let a = [3,35];
// console.log(a)
// let b = [3,54];
// console.log(b)
// let c = a.concat(b);
// console.log(c)
// console.log(a)
// console.log(b)