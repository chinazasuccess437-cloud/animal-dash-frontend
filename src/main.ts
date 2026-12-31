import "./style.css";
import { loadLocalProfile, saveLocalProfile, registerOfflineSupport } from "./offline";
registerOfflineSupport();
type Animal={name:string;asset:string};
const animals:Animal[]=[{name:"CHEETAH",asset:"avatar-cheetah.svg"},{name:"LION",asset:"avatar-lion.svg"},{name:"FOX",asset:"avatar-fox.svg"},{name:"RABBIT",asset:"avatar-rabbit.svg"},{name:"PANDA",asset:"avatar-panda.svg"},{name:"TURTLE",asset:"avatar-turtle.svg"}];
const app=document.querySelector<HTMLDivElement>("#app")!;
const profile=loadLocalProfile();
let selected=Math.max(0,animals.findIndex(a=>a.name.toLowerCase()===profile?.animal?.toLowerCase()));
let coins=2450,gems=120,timer=0;
const fallback="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 100'%3E%3Crect width='160' height='100' rx='12' fill='%230b1b2b'/%3E%3Cpath d='m12 80 40-50 28 28 22-18 46 40' fill='none' stroke='%23ffc400' stroke-width='5'/%3E%3C/svg%3E";
const img=(file:string,alt:string,cls="")=>`<img class="${cls}" src="/assets/${file}" alt="${alt}" draggable="false" onerror="this.onerror=null;this.src='${fallback}'">`;
const esc=(s:string)=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]||c));
function render(){
app.innerHTML=`<main class="menu-screen">${img("bg-main-menu.svg","","menu-background")}<div class="menu-vignette"></div>
<header class="player-bar">
<div class="player-identity"><div class="player-avatar-wrap">${img("avatar-cheetah.svg","Player avatar","player-avatar")}</div><div class="player-details"><div class="player-name-line"><strong>${esc(profile?.displayName||"BeastRider")}</strong><b class="level-chip">LEVEL 12</b></div><div class="xp-track"><span></span></div></div></div>
<div class="currencies"><div class="currency-chip">${img("icon-coin.svg","Gold")}<b>${coins.toLocaleString()}</b><button class="currency-add" data-add="coins" aria-label="Add gold">+</button></div><div class="currency-chip gem-chip">${img("icon-gem.svg","Gems")}<b>${gems}</b><button class="currency-add" data-add="gems" aria-label="Add gems">+</button></div></div>
<div class="utility-actions"><button class="utility-btn" data-utility="leaderboard" aria-label="Leaderboard">${img("icon-leaderboard.svg","")}<span>LEADERBOARD</span></button><button class="utility-btn reward-utility" data-utility="rewards" aria-label="Rewards">${img("icon-daily.svg","")}<span>REWARDS</span><i class="notification-dot">1</i></button><button class="utility-btn" data-utility="settings" aria-label="Settings">${img("icon-settings.svg","")}<span>SETTINGS</span></button><button class="utility-btn" data-utility="exit" aria-label="Exit"><b>↗</b><span>EXIT</span></button></div>
</header>
<div class="menu-layout"><nav class="side-nav" aria-label="Main menu">
<button class="nav-item active" data-nav="races"><span class="nav-glyph">◆</span><span>RACES</span><b>›</b></button><button class="nav-item blue-nav" data-nav="multiplayer"><span class="nav-glyph">◈</span><span>MULTIPLAYER</span></button><button class="nav-item" data-nav="leaderboard"><span class="nav-glyph">♛</span><span>LEADERBOARD</span></button><button class="nav-item" data-nav="achievements"><span class="nav-glyph">✦</span><span>ACHIEVEMENTS</span></button><button class="nav-item" data-nav="shop"><span class="nav-glyph">◫</span><span>SHOP</span></button><button class="nav-item" data-nav="daily"><span class="nav-glyph">◷</span><span>DAILY REWARDS</span><i class="nav-badge">1</i></button>
</nav><section class="brand-stage"><div class="brand-lockup">${img("logo-beastrix.svg","BEASTRIX — Race Beyond Limits","beastrix-logo")}</div></section>
<aside class="event-promo"><div class="promo-kicker">DAILY EVENTS <i>LIVE</i></div>${img("event-daily.svg","Daily event artwork","event-art")}<div class="promo-copy"><h2>WIN <em>BIG!</em></h2><p>Take on today's challenge and claim exclusive rewards.</p><button class="promo-cta" data-nav="daily">VIEW EVENTS <span>↗</span></button></div></aside></div>
<footer class="menu-bottom"><button class="join-room-btn" data-action="join-room"><span class="join-symbol">⌁</span><span><b>JOIN A ROOM</b><small>RACE WITH FRIENDS</small></span><strong>↗</strong></button><button class="quick-race-btn" data-action="quick-race"><span class="quick-race-inner"><small>READY, SET, GO!</small><b>QUICK RACE</b><i>▶</i></span></button><section class="animal-picker"><div class="animal-picker-heading"><span>CHOOSE ANIMAL</span></div><div class="animal-slots">${animals.map((a,i)=>`<button class="animal-slot ${i===selected?"chosen":""}" data-animal="${i}" aria-label="Choose ${a.name}" aria-pressed="${i===selected}">${img(a.asset,a.name)}<span>${a.name}</span><i>✓</i></button>`).join("")}</div></section></footer><div class="menu-toast" role="status" aria-live="polite"></div></main>`;
app.querySelectorAll<HTMLElement>("[data-animal]").forEach(el=>el.addEventListener("click",()=>{selected=Number(el.dataset.animal);saveLocalProfile({displayName:profile?.displayName??"BeastRider",animal:animals[selected].name,playerId:profile?.playerId});render();}));
app.querySelectorAll<HTMLElement>("[data-nav]").forEach(el=>el.addEventListener("click",()=>{const n=el.dataset.nav||"races";toast(n==="races"?"Races selected.":`${n.toUpperCase()} screen is not connected yet.`);}));
app.querySelectorAll<HTMLElement>("[data-utility]").forEach(el=>el.addEventListener("click",()=>toast(`${(el.dataset.utility||"UTILITY").toUpperCase()} is not connected yet.`)));
app.querySelectorAll<HTMLElement>("[data-add]").forEach(el=>el.addEventListener("click",()=>toast("Currency store is not connected yet.")));
app.querySelector('[data-action="join-room"]')?.addEventListener("click",()=>toast("Room joining is not connected yet."));
app.querySelector('[data-action="quick-race"]')?.addEventListener("click",()=>toast("Quick Race flow is not connected yet."));
}
function toast(message:string){const el=app.querySelector<HTMLElement>(".menu-toast");if(!el)return;el.textContent=message;el.classList.add("visible");window.clearTimeout(timer);timer=window.setTimeout(()=>el.classList.remove("visible"),2300);}
render();
