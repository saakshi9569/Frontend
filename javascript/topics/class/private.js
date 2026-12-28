class User {
    #message = "welcome to 101"
    login(){console.log(this.#message);}
}
const user = new User();
user.login(); //welcome to 101
//You cannot access it directly outside its class.
// console.log(user.#message);//syntax error 
