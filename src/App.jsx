import GameCanvas from "./components/GameCanvas";

export default function App(){
  return (
    <div className="app">
      <h1>Mahjong Slot Demo</h1>
      <GameCanvas />
      <div className="controls">
        <button className="spin">SPIN</button>
      </div>
    </div>
  )
}