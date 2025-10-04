import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title: string = '4ALINFO4';
  x: boolean = false;
  text: string = "";

  ngOnInit(): void {
    console.log("AppComponent initialized")
  }

  getText(): string{
    let t= "Hello"
    let x= false;
    //console.log(y)
    let y= "abc"
    if(t== "Hello"){
      x= true
    }else{
      t="Hello !"
    }
    console.log(y)
    return t
  }

  getNumber(): number{
    return 42
  }

  modifyText(){
    this.text= "This is the new text"
  }

//    f(input: boolean) {
// let a = 100;
// if (input) {
// let b = a + 1;
// return b; }
// // Error: 'b' doesn't exist here
// return b; }

}
