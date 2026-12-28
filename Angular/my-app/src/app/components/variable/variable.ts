import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-variable',
  styleUrl: './variable.scss',
  templateUrl: './variable.html',
})
export class Variable {
  username:string = "kumar";
  age:number = 20;
  votingAge:boolean = true;
  languages:string[] = ["reactjs", "expressjs", "python"];
  user:object = {
    name:"kevin",
    course:"angular",
  }
  Intro = {
    name:"kevin",
    greet(){
      `hello ${this.name}`;
    }
  }
}
