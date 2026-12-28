class Employee{
    static company = "Pwc";
    static showCompany(){
        console.log(this.company);
    }
    show(){
        console.log("without static");
    }
}
const emp = new Employee();
emp.show();
//Static method can be directly access
Employee.showCompany();
console.log(Employee.company);
/*
without static
Pwc
Pwc
*/
