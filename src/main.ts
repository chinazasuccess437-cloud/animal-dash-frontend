import "./style.css";
import { loadLocalProfile, saveLocalProfile, registerOfflineSupport } from "./offline";
registerOfflineSupport();
type Animal={name:string;asset:string};
const animals:Animal[]=[{name:"CHEETAH",asset:"avatar-cheetah.png"},{name:"LION",asset:"avatar-lion.png"},{name:"FOX",asset:"avatar-fox.png"},{name:"RABBIT",asset:"avatar-rabbit.png"},{name:"PANDA",asset:"avatar-panda.png"},{name:"TURTLE",asset:"avatar-turtle.png"}];
const app=document.querySelector<HTMLDivElement>("#app")!;
const profile=loadLocalProfile();
let selected=Math.max(0,animals.findIndex(a=>a.name.toLowerCase()===profile?.animal?.toLowerCase()));
let coins=2450,gems=120,timer=0;
const img=(file:string,alt:string,cls="")=>`<img class="${cls}" src="/assets/${file}" alt="${alt}" draggable="false">`;
const esc=(s:string)=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]||c));
function render(){
 app.innerHTML=`<main class="menu-screen">
 ${img("bg-main-menu.png","","menu-background")}<div class="menu-vignette"></div>
 <header class="player-bar">
  <div class="player-identity"><div class="player-avatar-wrap">${img("avatar-cheetah.png","Player avatar","player-avatar")}</div><div class="player-details"><div class="player-name-line"><strong>${esc(profile?.displayName||"GUEST RACER")}</strong><b class="level-chip">LVL 08</b></div><div class="xp-track"><span></span></div><small>2,450 / 3,000 XP</small></div></div>
  <div class="currencies"><div class="currency-chip">${img("icon-coin.png","Coins")}<b id="coin-count">${coins.toLocaleString()}</b><button class="currency-add" data-add="coins" aria-label="Get coins">+</button></div><div class="currency-chip gem-chip">${img("icon-gem.png","Gems")}<b id="gem-count">${gems}</b><button class="currency-add" data-add="gems" aria-label="Get gems">+</button></div></div>
  <div class="utility-actions"><button class="utility-btn" data-utility="settings" aria-label="Settings">${img("icon-settings.png","")}</button><button class="utility-btn" data-utility="inbox" aria-label="Inbox">${img("icon-mail.png","")}<i class="notification-dot"></i></button><button class="utility-btn" data-utility="help" aria-label="Help">${img("icon-help.png","")}</button></div>
 </header>
 <div class="menu-layout">
  <nav class="side-nav" aria-label="Main menu"><div class="nav-caption">GAME MENU</div>
   <button class="nav-item active" data-nav="races">${img("icon-races.png","")}<span>RACES</span><b>›</b></button>
   <button class="nav-item blue-nav" data-nav="multiplayer">${img("icon-multiplayer.png","")}<span>MULTIPLAYER</span></button>
   <button class="nav-item" data-nav="leaderboard">${img("icon-leaderboard.png","")}<span>LEADERBOARD</span></button>
   <button class="nav-item" data-nav="achievements">${img("icon-achievements.png","")}<span>ACHIEVEMENTS</span></button>
   <button class="nav-item" data-nav="shop">${img("icon-shop.png","")}<span>SHOP</span></button>
   <button class="nav-item" data-nav="daily">${img("icon-daily.png","")}<span>DAILY REWARDS</span><i class="nav-badge">1</i></button>
  </nav>
  <section class="brand-stage"><div class="brand-lockup">${img("logo-beastrix.png","BEASTRIX — Race Beyond Limits","beastrix-logo")}<p>RACE <span>BEYOND</span> LIMITS.</p></div><div class="stage-status"><i></i> JUNGLE CIRCUIT <span>•</span> SEASON 01</div></section>
  <aside class="event-promo"><div class="promo-topline"><span>LIMITED TIME</span><b>LIVE EVENT</b></div>${img("event-daily.png","Daily event artwork","event-art")}<div class="promo-copy"><small>DAILY CHALLENGE</small><h2>WIN <em>BIG!</em></h2><p>Take on today's challenge and claim exclusive rewards.</p><button class="promo-cta" data-nav="daily">VIEW EVENTS <span>↗</span></button></div></aside>
 </div>
 <footer class="menu-bottom">
  <button class="join-room-btn" data-action="join-room">${img("icon-multiplayer.png","")}<span><b>JOIN A ROOM</b><small>RACE WITH FRIENDS</small></span><strong>↗</strong></button>
  <button class="quick-race-btn" data-action="quick-race"><span class="quick-race-inner"><small>READY, SET, GO!</small><b>QUICK RACE</b><i>▶</i></span></button>
  <section class="animal-picker"><div class="animal-picker-heading"><span>CHOOSE ANIMAL</span><small>YOUR CHAMPION</small></div><div class="animal-slots">${animals.map((a,i)=>`<button class="animal-slot ${i===selected?"chosen":""}" data-animal="${i}" aria-label="Choose ${a.name}" aria-pressed="${i===selected}">${img(a.asset,a.name)}<span>${a.name}</span><i>✓</i></button>`).join("")}</div></section>
 </footer><div class="menu-toast" role="status" aria-live="polite"></div></main>`;
 app.querySelectorAll<HTMLElement>("[data-animal]").forEach(el=>el.addEventListener("click",()=>{selected=Number(el.dataset.animal);saveLocalProfile({displayName:profile?.displayName??"Guest Racer",animal:animals[selected].name,playerId:profile?.playerId});render();}));
 app.querySelectorAll<HTMLElement>("[data-nav]").forEach(el=>el.addEventListener("click",()=>{const n=el.dataset.nav||"races";toast(n==="races"?"Races selected. Mode Selection is Step 2.":`${n.toUpperCase()} will be built after Step 1 approval.`);}));
 app.querySelectorAll<HTMLElement>("[data-utility]").forEach(el=>el.addEventListener("click",()=>toast(`${(el.dataset.utility||"UTILITY").toUpperCase()} panel is not included in Step 1.`)));
 app.querySelectorAll<HTMLElement>("[data-add]").forEach(el=>el.addEventListener("click",()=>toast("Store integration is not connected yet.")));
 app.querySelector('[data-action="join-room"]')?.addEventListener("click",()=>toast("Room joining will be wired when the multiplayer screen is built."));
 app.querySelector('[data-action="quick-race"]')?.addEventListener("click",()=>toast("Quick Race will open the mode flow after Step 2 is approved."));
}
function toast(message:string){const el=app.querySelector<HTMLElement>(".menu-toast");if(!el)return;el.textContent=message;el.classList.add("visible");window.clearTimeout(timer);timer=window.setTimeout(()=>el.classList.remove("visible"),2300);}
render();