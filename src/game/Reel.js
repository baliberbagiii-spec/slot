import symbols from "./symbols";

export default class Reel{

constructor(scene,x,y){

this.scene=scene
this.x=x
this.y=y

this.symbolSprites=[]

for(let i=0;i<3;i++){

const symbol=symbols[
Math.floor(Math.random()*symbols.length)
]

const sprite=scene.add.text(
x,
y+i*110,
symbol,
{fontSize:"22px",color:"#ffd700"}
)

this.symbolSprites.push(sprite)

}

}

spin(delay){

this.scene.time.delayedCall(delay,()=>{

this.symbolSprites.forEach((sprite)=>{

const symbol=symbols[
Math.floor(Math.random()*symbols.length)
]

this.scene.tweens.add({

targets:sprite,
y:sprite.y+200,
duration:300,
yoyo:true,
ease:"Cubic.easeInOut",

onComplete:()=>{
sprite.setText(symbol)
}

})

})

})

}

}