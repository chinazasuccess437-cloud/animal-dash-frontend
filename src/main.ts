import Phaser from "phaser";
import { registerOfflineSupport, loadLocalProfile, saveLocalProfile } from "./offline";
registerOfflineSupport();
import { RaceScene } from "./race";
import "./style.css";

const animals = [
  { name: "Cheetah", emoji: "🐆", speed: "SPEED", color: "#f4a940", stat: "98" },
  { name: "Rabbit", emoji: "🐇", speed: "AGILITY", color: "#e88a9a", stat: "94" },
  { name: "Panda", emoji: "🐼", speed: "DEFENCE", color: "#9fb5c8", stat: "91" },
  { name: "Fox", emoji: "🦊", speed: "BALANCE", color: "#f07843", stat: "93" },
  { name: "Lion", emoji: "🦁", speed: "POWER", color: "#d9a34e", stat: "96" },
  { name: "Turtle", emoji: "🐢", speed: "ENDURANCE", color: "#75ad8a", stat: "89" }
];

const app = document.querySelector<HTMLDivElement>("#app")!;
app.innerHTML = `
  <main class="shell">
    <header class="topbar">
      <a class="brand" href="#"><img class="brand-logo" src="/beastrix-icon.svg" alt="" /><span>BEASTRIX</span></a>
      <nav class="main-nav" aria-label="Main navigation"><a class="nav-active" href="#home">HOME</a><a href="#modes">GAME MODES</a><a href="#champions">CHAMPIONS</a></nav>
      <div class="top-actions"><span class="online-pill"><i></i> SYSTEM ONLINE</span><button class="profile-button" aria-label="Guest profile">GR</button></div>
    </header>

    <section class="hero" id="home">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-line"></span> THE ULTIMATE ANIMAL RACING EXPERIENCE</p>
        <h1>RACE<br/><em>BEYOND</em><br/>LIMITS<span class="title-period">.</span></h1>
        <p class="intro">Every second counts. Choose your champion, master the track and take your place at the top.</p>
        <div class="hero-actions">
          <button class="primary" id="play"><span>▶</span> PLAY NOW</button>
          <button class="secondary" id="how">HOW TO PLAY <span>↗</span></button>
        </div>
        <div class="hero-proof"><span><b>06</b> CHAMPIONS</span><i></i><span><b>06</b> WORLDS</span><i></i><span><b>∞</b> WAYS TO WIN</span></div>
      </div>
      <div class="hero-art" aria-label="Featured jungle racing environment">
        <div class="scene-topline"><span>FEATURED TRACK</span><b>01 / JUNGLE RUN</b></div>
        <div class="scene-sun"></div><div class="scene-mist mist-a"></div><div class="scene-mist mist-b"></div>
        <div class="scene-mountain mountain-a"></div><div class="scene-mountain mountain-b"></div>
        <div class="scene-canopy canopy-a"></div><div class="scene-canopy canopy-b"></div>
        <div class="scene-track"><div class="track-stripe"></div><div class="track-glow"></div></div>
        <div class="racer-spotlight"><span class="racer-main">🐆</span><span class="racer-shadow">🦊</span><span class="racer-third">🦁</span></div>
        <div class="scene-bottom"><div><small>WORLD 01</small><strong>JUNGLE RUN</strong></div><span class="difficulty">DIFFICULTY <b>★★★☆☆</b></span></div>
      </div>
      <div class="hero-index">B / 001</div>
    </section>

    <section class="mode-section" id="modes">
      <div class="section-heading"><div><p class="eyebrow">CHOOSE YOUR BATTLE</p><h2>ONE GAME. <span>ENDLESS RIVALRIES.</span></h2></div><span class="section-index">GAME MODES / 02</span></div>
      <div class="mode-grid">
        <button class="mode-card mode-featured" id="solo-mode"><span class="mode-number">01</span><span class="mode-symbol">⚡</span><span class="mode-copy"><b>QUICK RACE</b><small>Jump straight into the action.</small></span><span class="mode-arrow">↗</span></button>
        <button class="mode-card" id="championship-mode"><span class="mode-number">02</span><span class="mode-symbol">🏆</span><span class="mode-copy"><b>CHAMPIONSHIP</b><small>Prove you belong at the top.</small></span><span class="mode-arrow">↗</span></button>
        <button class="mode-card" id="multiplayer-mode"><span class="mode-number">03</span><span class="mode-symbol">◎</span><span class="mode-copy"><b>MULTIPLAYER</b><small>Challenge racers around you.</small></span><span class="mode-arrow">↗</span></button>
      </div>
    </section>

    <section class="play-panel" id="play-panel">
      <div class="section-heading"><div><p class="eyebrow">BUILD YOUR LEGACY</p><h2>SELECT YOUR <span>CHAMPION.</span></h2></div><span class="section-index">ROSTER / 06</span></div>
      <div class="animal-grid" id="animal-grid"></div>
      <div class="race-footer"><div><small>YOUR CURRENT CHAMPION</small><strong id="selected-label">CHEETAH SELECTED</strong></div><button class="primary" id="race">ENTER THE RACE <span>→</span></button></div>
    </section>

    <section class="game-panel hidden" id="game-panel">
      <div class="game-heading"><div><p class="eyebrow">JUNGLE RUN / LIVE</p><h2>MAKE YOUR MOVE.</h2></div><button class="secondary" id="exit">EXIT RACE ×</button></div>
      <div id="game-container"></div>
      <p class="controls">↑ / SPACE JUMP <span>↓ SLIDE</span> <span>← → CHANGE LANES</span> <span>SWIPE ON MOBILE</span></p>
      <p class="game-note" id="game-note">Dodge obstacles and collect stars. More race modes are coming online.</p>
    </section>
    <footer><span>© BEASTRIX</span><span>RACE BEYOND LIMITS.</span><span>BUILT FOR THE BOLD.</span></footer>
  </main>
  <dialog id="help-dialog"><button class="close" id="close-help">×</button><p class="eyebrow">RACE CONTROL</p><h2>MASTER THE TRACK.</h2><p>Use the arrow keys or swipe on the game area. Jump over logs, slide under branches and switch lanes to avoid hazards. Collect stars as you race.</p><button class="primary" id="got-it">GOT IT</button></dialog>
`;

const savedProfile = loadLocalProfile();
let selected = Math.max(0, animals.findIndex(animal => animal.name === savedProfile?.animal));
const grid = document.querySelector<HTMLDivElement>("#animal-grid")!;
const selectedLabel = document.querySelector<HTMLElement>("#selected-label")!;
function renderAnimals() {
  grid.innerHTML = animals.map((animal, index) => `
    <button class="animal-card ${index === selected ? "chosen" : ""}" data-index="${index}" style="--animal-color:${animal.color}">
      <span class="animal-card-top"><small>RACER 0${index + 1}</small><span>${animal.stat}</span></span>
      <span class="animal-emoji">${animal.emoji}</span><strong>${animal.name.toUpperCase()}</strong><small class="animal-role">${animal.speed}</small>
      ${index === selected ? '<span class="selected-check">✓ SELECTED</span>' : '<span class="select-hint">SELECT RACER</span>'}
    </button>`).join("");
  grid.querySelectorAll<HTMLButtonElement>(".animal-card").forEach(card => card.addEventListener("click", () => {
    selected = Number(card.dataset.index);
    saveLocalProfile({ displayName: savedProfile?.displayName ?? "Guest Racer", animal: animals[selected].name, playerId: savedProfile?.playerId });
    selectedLabel.textContent = `${animals[selected].name.toUpperCase()} SELECTED`;
    renderAnimals();
  }));
}
renderAnimals();

let game: Phaser.Game | undefined;
const openSelection = () => document.querySelector("#play-panel")!.scrollIntoView({ behavior: "smooth" });
document.querySelector("#play")!.addEventListener("click", openSelection);
document.querySelector("#solo-mode")!.addEventListener("click", openSelection);
document.querySelector("#championship-mode")!.addEventListener("click", openSelection);
document.querySelector("#multiplayer-mode")!.addEventListener("click", () => {
  document.querySelector("#game-note")!.textContent = "Online multiplayer is not connected yet. Choose Quick Race to play the current prototype.";
  openSelection();
});
document.querySelector("#race")!.addEventListener("click", () => {
  document.querySelector("#play-panel")!.classList.add("hidden");
  document.querySelector("#game-panel")!.classList.remove("hidden");
  if (!game) {
    game = new Phaser.Game({
      type: Phaser.AUTO, width: 960, height: 480, parent: "game-container",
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
