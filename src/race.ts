import Phaser from "phaser";

type Hazard = { x: number; lane: number; kind: "log" | "rock" };

export class RaceScene extends Phaser.Scene {
  private runner!: Phaser.GameObjects.Text;
  private lane = 1;
  private jumpUntil = 0;
  private slideUntil = 0;
  private hazards: Hazard[] = [];
  private hazardViews: Phaser.GameObjects.Text[] = [];
  private stars: Phaser.GameObjects.Text[] = [];
  private distance = 0;
  private score = 0;
  private speed = 5;
  private scoreText!: Phaser.GameObjects.Text;
  private distanceText!: Phaser.GameObjects.Text;
  private ended = false;
  private animal: string;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private lastSpawn = 0;
  private touchStart?: { x: number; y: number };

  constructor(animal: string) { super("RaceScene"); this.animal = animal; }

  create() {
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height / 2, width, height, 0x9bd9b4);
    this.add.ellipse(width / 2, height * .52, width * 1.3, height * .65, 0x64b77c);
    this.add.rectangle(width / 2, height * .72, width, height * .5, 0xb98152);
    this.add.rectangle(width / 2, height * .72, width, 7, 0xf5d78c, .65);
    [width * .38, width * .62].forEach(x => this.add.rectangle(x, height * .72, 5, height * .5, 0xf5d78c, .65));
    for (let i = 0; i < 12; i++) {
      const x = Phaser.Math.Between(20, width - 20);
      const y = Phaser.Math.Between(30, 190);
      this.add.circle(x, y, Phaser.Math.Between(8, 20), 0x3d9467, .75);
    }
    this.runner = this.add.text(width / 2, height * .72, this.animal, { fontSize: "58px" }).setOrigin(.5).setDepth(5);
    this.scoreText = this.add.text(24, 22, "⭐ 0", { fontSize: "25px", color: "#173b2c", fontStyle: "bold" }).setDepth(10);
    this.distanceText = this.add.text(width - 24, 24, "0 m", { fontSize: "23px", color: "#173b2c", fontStyle: "bold" }).setOrigin(1, 0).setDepth(10);
    this.add.text(width / 2, 24, "JUNGLE DASH", { fontSize: "18px", color: "#17432f", fontStyle: "bold" }).setOrigin(.5).setDepth(10);
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.input.keyboard!.on("keydown-SPACE", () => this.jump());
    this.input.keyboard!.on("keydown-UP", () => this.jump());
    this.input.keyboard!.on("keydown-DOWN", () => { this.slideUntil = this.time.now + 650; });
    this.input.keyboard!.on("keydown-LEFT", () => this.changeLane(-1));
    this.input.keyboard!.on("keydown-RIGHT", () => this.changeLane(1));
    this.input.on("pointerdown", (p: Phaser.Input.Pointer) => { this.touchStart = { x: p.x, y: p.y }; });
    this.input.on("pointerup", (p: Phaser.Input.Pointer) => {
      if (!this.touchStart) return;
      const dx = p.x - this.touchStart.x, dy = p.y - this.touchStart.y;
      if (Math.abs(dx) > Math.abs(dy)) this.changeLane(dx > 0 ? 1 : -1);
      else if (dy < -20) this.jump(); else if (dy > 20) this.slideUntil = this.time.now + 650;
      this.touchStart = undefined;
    });
    this.add.text(width / 2, height - 24, "SWIPE OR USE ARROW KEYS", { fontSize: "14px", color: "#fff", fontStyle: "bold" }).setOrigin(.5);
  }

  private changeLane(direction: number) { this.lane = Phaser.Math.Clamp(this.lane + direction, 0, 2); }
  private jump() { if (this.time.now > this.jumpUntil && this.time.now > this.slideUntil) this.jumpUntil = this.time.now + 720; }

  update(_time: number, delta: number) {
    if (this.ended) return;
    const { width, height } = this.scale;
    const laneX = [width * .2, width * .5, width * .8][this.lane];
    const jumping = this.time.now < this.jumpUntil;
    const sliding = this.time.now < this.slideUntil;
    this.runner.setPosition(laneX, height * .72 - (jumping ? 85 : 0));
    this.runner.setScale(1, sliding ? .55 : 1);
    this.distance += delta * .018;
    this.speed = Math.min(10, 5 + this.distance / 500);
    this.distanceText.setText(`${Math.floor(this.distance)} m`);
    if (this.time.now - this.lastSpawn > Math.max(650, 1250 - this.distance)) {
      this.lastSpawn = this.time.now;
      const lane = Phaser.Math.Between(0, 2);
      const kind = Math.random() > .5 ? "log" : "rock";
      const view = this.add.text([width * .2, width * .5, width * .8][lane], -35, kind === "log" ? "🪵" : "🪨", { fontSize: "42px" }).setOrigin(.5);
      this.hazardViews.push(view); this.hazards.push({ x: -35, lane, kind });
      if (Math.random() > .45) {
        const starLane = Phaser.Math.Between(0, 2);
        const star = this.add.text([width * .2, width * .5, width * .8][starLane], -100, "⭐", { fontSize: "27px" }).setOrigin(.5);
        this.stars.push(star);
      }
    }
    this.hazardViews.forEach((view, i) => {
      view.y += this.speed;
      if (view.y > height + 50) { view.destroy(); this.hazardViews.splice(i, 1); this.hazards.splice(i, 1); }
      else if (this.hazards[i]?.lane === this.lane && view.y > height * .64 && view.y < height * .79 && !jumping && !sliding) this.finish();
    });
    this.stars.forEach((star, i) => {
      star.y += this.speed;
      if (star.y > height + 30) { star.destroy(); this.stars.splice(i, 1); }
      else if (star.y > height * .65 && star.y < height * .79 && Math.abs(star.x - laneX) < 30) {
        this.score += 1; this.scoreText.setText(`⭐ ${this.score}`); star.destroy(); this.stars.splice(i, 1);
      }
    });
  }

  private finish() {
    this.ended = true;
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height / 2, width, height, 0x10243a, .84).setDepth(20);
    this.add.text(width / 2, height / 2 - 45, "NICE RUN!", { fontSize: "48px", color: "#ffe08a", fontStyle: "bold" }).setOrigin(.5).setDepth(21);
    this.add.text(width / 2, height / 2 + 15, `You collected ${this.score} stars`, { fontSize: "25px", color: "#fff" }).setOrigin(.5).setDepth(21);
    this.add.text(width / 2, height / 2 + 65, "Choose EXIT RACE to try again", { fontSize: "17px", color: "#d9e9f5" }).setOrigin(.5).setDepth(21);
  }
}