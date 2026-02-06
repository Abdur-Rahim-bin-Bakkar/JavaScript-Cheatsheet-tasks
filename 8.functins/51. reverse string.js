let message = 'my name is md rahim sikdar';
let message2 = 'tafsir is very good person';
let message3 = 'the hat is very black';

function reverseString(string){
    let result = string.split(' ').reverse().join(' ');
    return result;
}
console.log(reverseString(message))
console.log(reverseString(message2))
console.log(reverseString(message3))


function reverseString2(string){
    let reverseArray = [];
    for(let i of string){
        reverseArray.unshift(i)
    }
    let result = reverseArray.join('')
    return result;
}
console.log(reverseString2(message2))