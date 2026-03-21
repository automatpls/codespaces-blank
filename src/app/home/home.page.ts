import { Component } from '@angular/core';
import {v4, Version4Options} from "uuid"


interface Heroes{
  uid:string
  heroname: string
  power: number|null
  mana: number|null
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
newhero: Heroes = {
  uid:v4(),
  heroname:"",
  power:null,
  mana:null
}
  heroes: Heroes[] = [
  {uid:v4(),heroname: "Knight", power: 100,mana: 30},
  {uid:v4(),heroname: "Spirit", power:30, mana: 10},
  {uid:v4(),heroname: "Healer", power:15, mana: 40}
]


    
  btnClick() {
  this.heroes.push({...this.newhero, uid: v4()});
}
  delClick(el:string){
    this.heroes = this.heroes.filter((record)=>record.uid != el)
  }
}