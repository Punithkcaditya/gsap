import * as PIXI from "pixi.js";
import { gsap } from "gsap";

(async () => {
  const app = new PIXI.Application();
  await app.init({
    resizeTo: window,
    backgroundAlpha: 0,
    antialias: true,
  });

  document.body.appendChild(app.canvas);

  // Load assets
  await PIXI.Assets.load([
    "/assets/walk1.png",
    "/assets/walk2.png",
  ]);

  const textures = [
    PIXI.Texture.from("/assets/walk1.png"),
    PIXI.Texture.from("/assets/walk2.png"),
  ];

  const dude = new PIXI.AnimatedSprite(textures);
  dude.anchor.set(0.5, 1);
  dude.scale.set(0.8);
  dude.y = app.screen.height * 0.92;

  app.stage.addChild(dude);

  dude.animationSpeed = 0.15;
  dude.play();

  // Bob
  gsap.to(dude, {
    y: dude.y - 6,
    duration: 0.18,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
  });

  function walk() {
    dude.x = -200;
    gsap.to(dude, {
      x: app.screen.width + 200,
      duration: 6,
      ease: "none",
      onComplete: walk,
    });
  }

  walk();

  window.addEventListener("resize", () => {
    dude.y = app.screen.height * 0.92;
  });
})();
