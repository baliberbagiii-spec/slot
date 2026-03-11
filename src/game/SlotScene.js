import Phaser from "phaser";
import Reel from "./Reel";

export default class SlotScene extends Phaser.Scene{

constructor(){
super("SlotScene")
}

create(){

this.reels=[]

for(let i=0;i<5;i++){

const reel=new Reel(
this,
150+i*130,
200
)

this.reels.push(reel)

}

this.input.on("pointerdown",()=>{

this.reels.forEach((reel,i)=>{

reel.spin(i*200)

})

})

}
}