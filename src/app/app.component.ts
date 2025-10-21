import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})


export class AppComponent {
  minhaProp = true;
  pessoa: any = {
    name: undefined,
    status: 1,
  };
  
  toggleProp() {
    this.minhaProp = !this.minhaProp;
  }
  isTruthy(){
    // return {};
    // return [];
    // return true;
    // return 42;
    // return "foo";
    // return false;
    // return 0;
    // return this.pessoa.status;
  }

  isFalsy(){
    // return null;
    // return undefined;
    // return NaN;
    // return "";
    // return 0;
    // return this.pessoa.name;
    // return this.pessoa.edereco?.rua;
  }
}