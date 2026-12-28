import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-app');
  username: string = 'kumar';
  age: number = 20;
  votingAge:boolean = true;
  languages:string[] = ['reactjs', 'expressjs', 'python'];
  user:any = {
    name: 'kevin',
    course: 'angular',
  };
  Intro = {
    name: 'kevin',
    greet() {
      return `hello ${this.name}`;
    },
  };
}
