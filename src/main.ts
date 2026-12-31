import Phaser from "phaser";
import { registerOfflineSupport, loadLocalProfile, saveLocalProfile } from "./offline";
registerOfflineSupport();
import { RaceScene } from "./race";
import "./style.css";

const animals = [
  { name: "Cheetah", emoji: "🐆", speed: "Fast burst", color: "#ffbd59" },
  { name: "Rabbit", emoji: "🐰", speed: "Quick jump", color: "#ff8eaa" },
  { name: "Panda", emoji: "🐼", speed: "Steady shield", color: "#b8c8dc" },
  { name: "Fox", emoji: "🦊", speed: "Agile dash", color: "#ff9864" },
  { name: "Lion", emoji: "🦁", speed: "Power sprint", color: "#f4c45e" },
  { name: "Turtle", emoji: "🐢", speed: "Strong guard", color: "#82d6a0" }
];

const app = document.querySelector<HTMLDivElement>("#app")!;
app.innerHTML = `
  <main class="shell">
    <header class="topbar">
      <a class="brand" href="#"><img class="brand-logo" src="/beastrix-icon.svg" alt="" /><span>BEASTRIX</span></a>
      <span class="online-pill"><i></i> ADVENTURE AWAITS</span>
    </header>
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">THE GREAT WILD RACE</p>
        <h1>RACE BEYOND.<br><span>LIMITS.</span></h1>
        <p class="intro">Pick your animal, hit the trail and dash through worlds packed with surprises.</p>
        <div class="hero-actions">
          <button class="primary" id="play">▶ &nbsp; START RACING</button>
          <button class="secondary" id="how">HOW TO PLAY</button>
        </div>
        <div class="stats"><span>🐾 <b>6</b> racers</span><span>🌎 <b>6</b> worlds planned</span><span>🏁 <b>1</b> wild adventure</span></div>
      </div>
      <div class="hero-art" aria-label="Animal racers">
        <div class="sun"></div><div class="cloud cloud-one"></div><div class="cloud cloud-two"></div>
        <div class="hill hill-back"></div><div class="hill hill-front"></div>
        <div class="animal-showcase"><span>🐆</span><span>🦊</span><span>🐰</span></div>
        <div class="track-label">JUNGLE TRAIL <b>01</b></div>
      </div>
    </section>
    <section class="play-panel" id="play-panel">
      <div class="section-heading"><div><p class="eyebrow">CHOOSE YOUR CHAMPION</p><h2>Who's leading the dash?</h2></div><span class="step">01 / 02</span></div>
      <div class="animal-grid" id="animal-grid"></div>
      <div class="race-footer"><span id="selected-label">Cheetah selected</span><button class="primary" id="race">LET'S RACE &nbsp; →</button></div>
    </section>
    <section class="game-panel hidden" id="game-panel">
      <div class="game-heading"><div><p class="eyebrow">JUNGLE TRAIL</p><h2>Make your move!</h2></div><button class="secondary" id="exit">EXIT RACE</button></div>
      <div id="game-container"></div>
      <p class="controls">↑ / SPACE JUMP <span>↓ SLIDE</span> <span>← → CHANGE LANES</span> <span>On mobile: swipe</span></p>
      <p class="game-note" id="game-note">Dodge the obstacles and collect stars. This is your first playable prototype.</p>
    </section>
    <footer><span>BEASTRIX</span><span>Race Wild. Race Free. 🐾</span></footer>
  </main>
  <dialog id="help-dialog"><button class="close" id="close-help">×</button><p class="eyebrow">QUICK GUIDE</p><h2>Ready, set, dash!</h2><p>Use the arrow keys or swipe on the game area. Jump over logs, slide under branches and switch lanes to avoid hazards. Collect stars as you race.</p><button class="primary" id="got-it">GOT IT</button></dialog>
`;

const savedProfile = loadLocalProfile();
let selected = Math.max(0, animals.findIndex(animal => animal.name === savedProfile?.animal));
const grid = document.querySelector<HTMLDivElement>("#animal-grid")!;
const selectedLabel = document.querySelector<HTMLElement>("#selected-label")!;
function renderAnimals() {
  grid.innerHTML = animals.map((animal, index) => `
    <button class="animal-card ${index === selected ? "chosen" : ""}" data-index="${index}" style="--animal-color:${animal.color}">
      <span class="animal-emoji">${animal.emoji}</span><strong>${animal.name}</strong><small>${animal.speed}</small>
      ${index === selected ? '<span class="selected-check">✓</span>' : ""}
    </button>`).join("");
  grid.querySelectorAll<HTMLButtonElement>(".animal-card").forEach(card => card.addEventListener("click", () => {
    selected = Number(card.dataset.index);
    saveLocalProfile({ displayName: savedProfile?.displayName ?? "Guest Racer", animal: animals[selected].name, playerId: savedProfile?.playerId });
    selectedLabel.textContent = `${animals[selected].name} selected`;
    renderAnimals();
  }));
}
renderAnimals();

let game: Phaser.Game | undefined;
document.querySelector("#play")!.addEventListener("click", () => document.querySelector("#play-panel")!.scrollIntoView({ behavior: "smooth" }));
document.querySelector("#race")!.addEventListener("click", () => {
  document.querySelector("#play-panel")!.classList.add("hidden");
  document.querySelector("#game-panel")!.classList.remove("hidden");
  if (!game) {
    game = new Phaser.Game({
      type: Phaser.AUTO,
      width: 960,
      height: 480,
      parent: "game-container",
      backgroundColor: "#b9e9d2",
      scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      scene: [new RaceScene(animals[selected].emoji)]
    });
  } else {
    game.destroy(true);
    game = new Phaser.Game({
      type: Phaser.AUTO, width: 960, height: 480, parent: "game-container",
      backgroundColor: "#b9e9d2", scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      scene: [new RaceScene(animals[selected].emoji)]
    });
  }
  document.querySelector("#game-panel")!.scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#exit")!.addEventListener("click", () => {
  game?.destroy(true); game = undefined;
  document.querySelector("#game-panel")!.classList.add("hidden");
  document.querySelector("#play-panel")!.classList.remove("hidden");
  document.querySelector("#play-panel")!.scrollIntoView({ behavior: "smooth" });
});
const dialog = document.querySelector<HTMLDialogElement>("#help-dialog")!;
document.querySelector("#how")!.addEventListener("click", () => dialog.showModal());
document.querySelector("#close-help")!.addEventListener("click", () => dialog.close());
document.querySelector("#got-it")!.addEventListener("click", () => dialog.close());