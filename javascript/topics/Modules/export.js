const PI = Math.PI;
function add(...args){
    return args.reduce((num,total) => total+num);
}
function mul(...args){
    return args.reduce((num,total)=> num*total);
}
function print(msg){
    console.log(msg);
}
export {PI,add,mul}; //multiple exports

//single exports
// export default function add(...args){
//     return args.reduce((num,total)=> tot+num);
// }