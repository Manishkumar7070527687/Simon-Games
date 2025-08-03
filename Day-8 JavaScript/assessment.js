
let num = [ 1,2,3,4,5];

const square =  num.map((num)=>{
    return num*num;
})

const sum = num.reduce((acc,num)=>{
    return acc + num;
})
const sum2 = num.map((num)=>{
    return 5 + num;
})


let avg = sum/num.length;
console.log(avg);
console.log(square);
console.log(sum);
console.log(sum2);

let strings=["adam","bob","catlyn","donald","eve"];

let upper = strings.map((strings)=>{
    return strings.toUpperCase();
})
console.log(upper);


const mergeObjects = (obj1,obj2)=>(
    {...obj1,...obj2}
);

const result =mergeObjects({a :1,b :2},{c:3,d:4});
console.log(result);