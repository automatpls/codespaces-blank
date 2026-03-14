import { Component } from '@angular/core';


interface Heroes{
  Heroname: string
  power: number
  mana: number

}




@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  constructor() {}
  myname: string = "qewsares"
  todo: string[] = [
    "sss",
    "qq"
  ]

  heroes: Heroes[] = [
  {Heroname: "Knight", power: 100,mana: 3},
  {Heroname: "Spirit", power:30, mana: 1},
  {Heroname: "Healer", power:15, mana: 4}
]
btnClick(){
  this.myname = this.myname + "!"
}

}

