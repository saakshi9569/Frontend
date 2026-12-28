class Vehicle{
    constructor(name){
        this.name = name;
    }
    start(){
        console.log(`${this.name} vehichle function start`)
    }
}
class car extends Vehicle{
    start(){
        super.start(); //call parent class function
        console.log(`${this.name} car function started`);
    }
}
const check = new car("BMW");
console.log(check.start());