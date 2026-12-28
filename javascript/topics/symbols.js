//1.Object properties
let id = Symbol("id");
let user = {
    name: "john",
    age: 40,
    [id]: 111
}
for (let key in user){
    console.log("key: ",key);
}
console.log(JSON.stringify(user));
console.log(Object.keys(user));

//UNique constants
const logLevels = {
    DEBUG: Symbol('debug'),
    INFO: Symbol('info'),
    WARN: Symbol('warn'),
    ERROR: Symbol('error')
}
console.log(logLevels.DEBUG, 'debug message');

//Equality checks
console.log(Symbol("foo")=== Symbol('foo'));
console.log(Symbol.for('foo')=== Symbol.for('foo'));
/**
 * 
key:  name
key:  age
{"name":"john","age":40}
[ 'name', 'age' ]
Symbol(debug) debug message
false
true
 */