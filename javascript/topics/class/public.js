class Employee{
    constructor(name){
        this.name = name;
    }
    showName(){
        console.log(this.name);
    }
}
const emp = new Employee('harish');
console.log(emp.name); //harish
emp.showName(); //harish