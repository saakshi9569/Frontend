class Square{
    constructor(length){
        this.length=length;
    }
    //getter
    get area(){
        return this.length * this.length;
    }
    //setter
    set area(value){
        this.length=Math.sqrt(value);
    }
}
const s= new Square(5);
console.log(s.area);

s.area = 100;
console.log("length: "+ s.length);