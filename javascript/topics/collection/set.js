let mySet = new Set();
mySet.add(1);
mySet.add("hello");
mySet.add({one:1, two:2, three:3});
console.log(mySet);
console.log(mySet.size);
console.log(mySet.has(2));
/*
{ 1, 'hello', { one: 1, two: 2, three: 3 } }
3
false
 */