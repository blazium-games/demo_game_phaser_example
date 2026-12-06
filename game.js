var STORAGE_KEY = "blazium-clicks";

class Clicker extends Phaser.Scene {
  constructor() {
    super("clicker");
    this.clicks = Number(localStorage.getItem(STORAGE_KEY) || "0");
    if (!Number.isFinite(this.clicks) || this.clicks < 0) this.clicks = 0;
  }

  preload() {
    this.load.image("logo", "logo.png");
  }

  create() {
    this.cameras.main.setBackgroundColor("#220f25");
    var logo = this.add.image(this.scale.width / 2, this.scale.height / 2 - 30, "logo");
    logo.setDisplaySize(180, 180);
    logo.setInteractive({ useHandCursor: true });
    this.label = this.add.text(this.scale.width / 2, this.scale.height / 2 + 120, String(this.clicks), {
      fontFamily: "Roboto, sans-serif",
      fontSize: "48px",
      color: "#ff80ff"
    }).setOrigin(0.5);
    var self = this;
    logo.on("pointerdown", function () {
      self.clicks += 1;
      localStorage.setItem(STORAGE_KEY, String(self.clicks));
      self.label.setText(String(self.clicks));
    });
    if (window.BlaziumPhaser) {
      window.BlaziumPhaser.lifecycle.ready();
      window.BlaziumPhaser.attach(this.game);
    }
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: "game",
  width: 480,
  height: 640,
  backgroundColor: "#220f25",
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: Clicker
});
