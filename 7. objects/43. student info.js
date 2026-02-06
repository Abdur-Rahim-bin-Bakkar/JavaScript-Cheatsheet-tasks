let studentInfo = {
    name:'Rahim',
    roll:768924,
    age:20,
    department:'cst',
    sheshion:'22-23'
}
// studentInfo.year = 2025
// console.log(studentInfo)


// console.log(Object.keys(studentInfo))

// console.log(Object.values(studentInfo))


// console.log(studentInfo.hasOwnProperty('name'))


// let obj = {}
// for(let i in studentInfo){
//     obj[i] = studentInfo[i]
// }
// console.log(obj)


let obj2 = {};
let keys = Object.keys(studentInfo)
for(let i = 0; i< keys.length; i++){
    obj2[keys[i]] =studentInfo[keys[i]]
}
console.log(obj2)