import Phaser from "phaser";
type Hazard={lane:number;kind:"log"|"rock";view:Phaser.GameObjects.Text};
export class RaceScene extends Phaser.Scene{
 private runner!:Phaser.GameObjects.Text; private lane=1; private jumpUntil=0; private slideUntil=0;
 private hazards:Hazard[]=[]; private stars:Phaser.GameObjects.Text[]=[]; private distance=0; private score=0; private speed=5;
 private scoreText!:Phaser.GameObjects.Text; private distanceText!:Phaser.GameObjects.Text; private cursors!:Phaser.Types.Input.Keyboard.CursorKeys;
 private ended=false; private animal:string; private lastSpawn=0; private touchStart?:{x:number;y:number};
 private laneMarks:Phaser.GameObjects.Rectangle[]=[]; private trees:Phaser.GameObjects.Arc[]=[]; private sceneryTick=0;
 constructor(animal:string){super("RaceScene");this.animal=animal;}
 create(){
  const {width:w,height:h}=this.scale;
  this.add.rectangle(w/2,h*.25,w,h*.5,0x82b8a0);
  this.add.circle(w*.78,h*.16,48,0xf5d18a,.9);
  this.add.ellipse(w*.5,h*.48,w*1.4,h*.48,0x356c4c);
  this.add.ellipse(w*.08,h*.42,w*.55,h*.38,0x214b3b);
  this.add.ellipse(w*.92,h*.4,w*.6,h*.4,0x28553e);
  for(let i=0;i<26;i++){const side=i%2===0?-1:1;const x=side===-1?Phaser.Math.Between(10,w*.22):Phaser.Math.Between(w*.78,w-10);const y=Phaser.Math.Between(70,h*.52);const t=this.add.circle(x,y,Phaser.Math.Between(12,28),[0x1c4a35,0x286344,0x39764b][i%3],.95);this.trees.push(t);}
  const road=this.add.graphics();road.fillStyle(0x252b2b,1);road.beginPath();road.moveTo(w*.35,h*.43);road.lineTo(w*.65,h*.43);road.lineTo(w*.98,h);road.lineTo(w*.02,h);road.closePath();road.fillPath();
  road.lineStyle(5,0xc8b77f,.95);road.beginPath();road.moveTo(w*.35,h*.43);road.lineTo(w*.02,h);road.moveTo(w*.65,h*.43);road.lineTo(w*.98,h);road.strokePath();
  const stripe=this.add.graphics();stripe.lineStyle(2,0xe4d7b2,.75);stripe.beginPath();stripe.moveTo(w*.5,h*.45);stripe.lineTo(w*.5,h);stripe.strokePath();
  for(const laneX of [w*.395,w*.605])for(let i=0;i<5;i++){const mark=this.add.rectangle(laneX,h*.49+i*75,3,26,0xe5d6a7,.7);this.laneMarks.push(mark);}
  this.add.rectangle(w/2,0,w,55,0x0b1715,.82).setOrigin(.5,0).setDepth(8);
  this.add.text(20,14,"⭐ 0",{fontSize:"22px",color:"#fff4ce",fontStyle:"bold"}).setDepth(10);
  this.scoreText=this.add.text(20,14,"⭐ 0",{fontSize:"22px",color:"#fff4ce",fontStyle:"bold"}).setDepth(11);
  this.distanceText=this.add.text(w-20,14,"0 m",{fontSize:"22px",color:"#fff4ce",fontStyle:"bold"}).setOrigin(1,0).setDepth(11);
  this.add.text(w/2,17,"JUNGLE RUN",{fontSize:"16px",color:"#f4ad42",fontStyle:"bold"}).setOrigin(.5,0).setDepth(11);
  this.runner=this.add.text(w/2,h*.78,this.animal,{fontSize:"68px"}).setOrigin(.5).setDepth(6);
  this.add.ellipse(w/2,h*.84,85,18,0x000000,.28).setDepth(5);
  this.cursors=this.input.keyboard!.createCursorKeys();
  this.input.keyboard!.on("keydown-SPACE",()=>this.jump());this.input.keyboard!.on("keydown-UP",()=>this.jump());
  this.input.keyboard!.on("keydown-DOWN",()=>this.slide());this.input.keyboard!.on("keydown-LEFT",()=>this.changeLane(-1));this.input.keyboard!.on("keydown-RIGHT",()=>this.changeLane(1));
  this.input.on("pointerdown",(p:Phaser.Input.Pointer)=>{this.touchStart={x:p.x,y:p.y};});
  this.input.on("pointerup",(p:Phaser.Input.Pointer)=>{if(!this.touchStart)return;const dx=p.x-this.touchStart.x,dy=p.y-this.touchStart.y;if(Math.abs(dx)>Math.abs(dy))this.changeLane(dx>0?1:-1);else if(dy< -20)this.jump();else if(dy>20)this.slide();this.touchStart=undefined;});
 }
 private changeLane(d:number){this.lane=Phaser.Math.Clamp(this.lane+d,0,2);}
 private jump(){if(this.time.now>this.jumpUntil&&this.time.now>this.slideUntil)this.jumpUntil=this.time.now+720;}
 private slide(){if(this.time.now>this.jumpUntil)this.slideUntil=this.time.now+650;}
 update(_t:number,delta:number){
  if(this.ended)return;const {width:w,height:h}=this.scale;const laneXs=[w*.23,w*.5,w*.77];const jumping=this.time.now<this.jumpUntil;const sliding=this.time.now<this.slideUntil;
  this.runner.setPosition(laneXs[this.lane],h*.78-(jumping?95:0)).setScale(1,sliding?.52:1).setAngle(sliding?0:Math.sin(this.time.now/85)*2);
  this.distance+=delta*.018;this.speed=Math.min(12,5+this.distance/360);this.distanceText.setText(Math.floor(this.distance)+" m");
  this.laneMarks.forEach((mark,i)=>{mark.y+=this.speed*(.7+(i%5)*.14);if(mark.y>h)mark.y=h*.45;});
  this.sceneryTick+=delta;if(this.sceneryTick>95){this.sceneryTick=0;this.trees.forEach(tree=>{tree.y+=this.speed*.5;if(tree.y>h*.58)tree.y=Phaser.Math.Between(65,h*.35);});}
  if(this.time.now-this.lastSpawn>Math.max(600,1250-this.distance)){this.lastSpawn=this.time.now;const lane=Phaser.Math.Between(0,2);const kind=Math.random()>.5?"log":"rock";const view=this.add.text(laneXs[lane],h*.43,kind==="log"?"🪵":"🪨",{fontSize:"38px"}).setOrigin(.5).setDepth(4);this.hazards.push({lane,kind,view});if(Math.random()>.42){const star=this.add.text(laneXs[Phaser.Math.Between(0,2)],h*.43-70,"⭐",{fontSize:"26px"}).setOrigin(.5).setDepth(4);this.stars.push(star);}}
  for(let i=this.hazards.length-1;i>=0;i--){const hazard=this.hazards[i];hazard.view.y+=this.speed*1.55;hazard.view.setScale(.55+hazard.view.y/h*.75);if(hazard.view.y>h+45){hazard.view.destroy();this.hazards.splice(i,1);}else if(hazard.lane===this.lane&&hazard.view.y>h*.69&&hazard.view.y<h*.82&&!jumping&&!sliding)this.finish();}
  for(let i=this.stars.length-1;i>=0;i--){const star=this.stars[i];star.y+=this.speed*1.45;star.setScale(.6+star.y/h*.5);if(star.y>h+30){star.destroy();this.stars.splice(i,1);}else if(star.y>h*.68&&star.y<h*.84&&Math.abs(star.x-laneXs[this.lane])<35){this.score++;this.scoreText.setText("⭐ "+this.score);star.destroy();this.stars.splice(i,1);}}
 }
 private finish(){this.ended=true;const {width:w,height:h}=this.scale;this.add.rectangle(w/2,h/2,w,h,0x07120f,.82).setDepth(20);this.add.text(w/2,h/2-48,"RACE OVER",{fontSize:"48px",color:"#f4ad42",fontStyle:"bold"}).setOrigin(.5).setDepth(21);this.add.text(w/2,h/2+8,"DISTANCE  "+Math.floor(this.distance)+" m",{fontSize:"22px",color:"#fff"}).setOrigin(.5).setDepth(21);this.add.text(w/2,h/2+48,"STARS COLLECTED  "+this.score,{fontSize:"18px",color:"#dce7df"}).setOrigin(.5).setDepth(21);this.add.text(w/2,h/2+88,"EXIT TO RETURN TO THE RACE HUB",{fontSize:"12px",color:"#f4ad42"}).setOrigin(.5).setDepth(21);}
}
