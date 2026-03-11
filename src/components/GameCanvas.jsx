import { useEffect, useRef } from "react";
import Phaser from "phaser";
import SlotScene from "../game/SlotScene";

export default function GameCanvas(){
  const gameRef = useRef(null);

  useEffect(()=>{
    const config = {
      type: Phaser.AUTO,
      width: 900,
      height: 600,
      parent: gameRef.current,
      backgroundColor: "#0d0f26",
      scene: [SlotScene]
    };

    new Phaser.Game(config);
  },[]);

  return <div ref={gameRef}></div>
}