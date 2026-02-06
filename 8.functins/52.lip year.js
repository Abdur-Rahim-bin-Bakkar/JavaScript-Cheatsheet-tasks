function lipYear(year){
    if(year % 4 ===0 && year%100===0 && year %400===0){
        let result = year + ' is lip year';
        return result;
    }
    else if(year %4 ===0 && year %100 !==0){
        let result = year + ' is lip year';
        return result;
    }
    else{
        let result = year + ' is not lip year';
        return result;
    }
}
console.log(lipYear(1700));
console.log(lipYear(1725))
console.log(lipYear(1724))
console.log(lipYear(1600))