let typeMap = new Map();
var keyObj = {'one': 1}
typeMap.set('10','string') //string
typeMap.set(10,'number');  //number
typeMap.set(true,'boolean');//boolean
typeMap.set(keyObj,'object');//object

console.log(typeMap.get(10));//number
console.log(typeMap.get('10'));//string
console.log(typeMap.get(keyObj));//object
console.log(typeMap.get({'one':1}));//undefined

console.log(typeMap.size);

for(let item of typeMap){
    console.log(item);
}
console.log("---------------")
for(let item in typeMap){
    console.log(item);
}

/*
number
string
object
undefined
4
[ '10', 'string' ]
[ 10, 'number' ]
[ true, 'boolean' ]
[ { one: 1 }, 'object' ]
---------------
*/

