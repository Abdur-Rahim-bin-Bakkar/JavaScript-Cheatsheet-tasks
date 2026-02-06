let friends = ['rahim','abir','hadi','sadik','hadi','alamin','sumon','alamin'];

function findUniqueValue(values){
    let choiceObject = {};
    let finalList = [];
    for(let value of values){
        if(!choiceObject.hasOwnProperty(value)){
            choiceObject[value] = 1;
        }
        else{
            choiceObject[value]++
        }
    }
    for(let choice in choiceObject){
        if(choiceObject[choice] >1){
            continue;
        }
        else{
            finalList.push(choice)
        }
    }
    return finalList;
}
console.log(findUniqueValue(friends))