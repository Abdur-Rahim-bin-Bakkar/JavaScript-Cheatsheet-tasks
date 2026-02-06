let biriyaniKhor = ['hadi','rahim','alamin','hadi','sajid','Hadi','sajid'];

function removeDuplicate(names){
    let nameResult = [];
    for(let i of names){
        i = i.toLowerCase()
        if(!nameResult.includes(i)){
            nameResult.push(i)
        }
    }
    return nameResult;
}
console.log(removeDuplicate(biriyaniKhor))


