function markGrade(mark){
    if(mark > 85){
        let result = mark + ' is A+';
        return result;
    }
    else if(mark > 80){
        let result = mark + ' is A';
        return result;
    }
    else if(mark > 70){
        let result = mark + ' is B';
        return result;
    }
    else if(mark > 60){
        let result = mark + ' is C';
        return result;
    }
    else if(mark > 50){
        let result = mark + ' is D';
        return result;
    }
    else{
        let result = ' you is fail';
        return result;
    }
}

console.log(markGrade(80))
console.log(markGrade(70))
console.log(markGrade(90))