import * as PIXI from "pixi.js";
import { gsap } from "gsap";

(async () => {
  const app = new PIXI.Application();
  await app.init({ resizeTo: window, backgroundColor: 0x000000 });
  document.body.appendChild(app.canvas);

  // Load assets
  await PIXI.Assets.load([
    "/assets/bike34.jpeg",
    "/assets/tyre_cut.png",
    "/assets/tyre_no_background.png",
    "/assets/naro-removebg-preview.png",
    "/assets/women_head-removebg-preview.png",
    "/assets/fa-1.png",
    "/assets/face2-removebg-preview.png",
    "/assets/face2-removebg-preview-angry-removebg-preview.png",
    "/assets/Gemini_Generated.png",
    "/assets/theek.png",
    "/assets/hand_mod1-removebg-preview.png",
    "/assets/hand_mod-removebg-preview.png",
    "/assets/leg_top2-removebg-preview.png",
    "/assets/leg_top-removebg-preview.png",
    "/assets/leg-removebg-preview.png",
    "/assets/men-removebg-preview.png",
    "/assets/men_head-removebg-preview.png",
    "/assets/dustbin-removebg-preview.png",
  ]);

  // 1) A container that holds bike + wheels
  const rig = new PIXI.Container();
  app.stage.addChild(rig);

  // Bike
  const bike = PIXI.Sprite.from("/assets/bike34.jpeg");
  bike.anchor.set(0.5, 1);
  bike.scale.set(0.4);
  bike.x = 0;
  bike.y = 0;
  rig.addChild(bike);

  // Wheels
  const frontWheel = PIXI.Sprite.from("/assets/tyre_cut.png");
  const backWheel  = PIXI.Sprite.from("/assets/tyre_no_background.png");

  // IMPORTANT: rotate around center
  frontWheel.anchor.set(0.5);
  backWheel.anchor.set(0.5);

  // Match scale to bike (usually same scale, tweak if needed)
  frontWheel.scale.set(0.3);
  backWheel.scale.set(0.3);

  // 2) Wheel center offsets relative to BIKE's local coords (because they are in same container)
  // You'll tweak these two points
  const FRONT_WHEEL = { x: 180, y: -120 };
  const BACK_WHEEL  = { x: -100, y: -120 };

  frontWheel.position.set(FRONT_WHEEL.x, FRONT_WHEEL.y);
  backWheel.position.set(BACK_WHEEL.x, BACK_WHEEL.y);

  rig.addChild(backWheel);
  rig.addChild(frontWheel);

  // Overlay image on top of the bike (seated pose)
  const noi = PIXI.Sprite.from("/assets/naro-removebg-preview.png");
  noi.anchor.set(0.5, 1);
  noi.scale.set(0.35);
  // Tweak these to "sit" on the seat and keep legs visible
  const NOI_OFFSET = { x: -40, y: -bike.height * 0.4 };
  noi.position.set(NOI_OFFSET.x, NOI_OFFSET.y);
  rig.addChild(noi);

  // Woman head near the rider's shoulder
  const womanHead = PIXI.Sprite.from("/assets/women_head-removebg-preview.png");
  womanHead.anchor.set(0, 1);
  womanHead.scale.set(0.3);
  const WOMAN_HEAD_OFFSET = { x: -12, y: -noi.height * 0.85 };
  womanHead.position.set(
    NOI_OFFSET.x + WOMAN_HEAD_OFFSET.x,
    NOI_OFFSET.y + WOMAN_HEAD_OFFSET.y
  );
  rig.addChild(womanHead);

  // Additional heads in the same position as the woman head
  const fa1 = PIXI.Sprite.from("/assets/fa-1.png");
  fa1.anchor.set(0.1, 1);
  fa1.scale.set(0.6);
  const WOMAN_HEAD_OFFSET1 = { x: -10, y: -noi.height * 0.8 };
  fa1.position.set(
    NOI_OFFSET.x + WOMAN_HEAD_OFFSET1.x,
    NOI_OFFSET.y + WOMAN_HEAD_OFFSET1.y
  );
  rig.addChild(fa1);
  fa1.visible = false;

  const fa2 = PIXI.Sprite.from("/assets/face2-removebg-preview.png");
  fa2.anchor.set(0.1, 1.1);
  fa2.scale.set(0.35);
  const WOMAN_HEAD_OFFSET2 = { x: -7, y: -noi.height * 0.8 };
  fa2.position.set(
    NOI_OFFSET.x + WOMAN_HEAD_OFFSET2.x,
    NOI_OFFSET.y + WOMAN_HEAD_OFFSET2.y
  );
  rig.addChild(fa2);
  fa2.visible = false;

  const fa3 = PIXI.Sprite.from("/assets/face2-removebg-preview-angry-removebg-preview.png");
  fa3.anchor.set(0.1, 1.1);
  fa3.scale.set(0.37);
  const WOMAN_HEAD_OFFSET3 = { x: -7, y: -noi.height * 0.8 };
  fa3.position.set(
    NOI_OFFSET.x + WOMAN_HEAD_OFFSET3.x,
    NOI_OFFSET.y + WOMAN_HEAD_OFFSET3.y
  );
  rig.addChild(fa3);
  fa3.visible = false;

  // Woman hand item image
  const womanHandItem = PIXI.Sprite.from(
    "/assets/Gemini_Generated.png"
  );
  womanHandItem.anchor.set(-0.1, -0.1);
  womanHandItem.scale.set(0.15);
  const WOMAN_HAND_ITEM_OFFSET = { x: 22, y: -noi.height * 0.6 };
  womanHandItem.position.set(
    NOI_OFFSET.x + WOMAN_HAND_ITEM_OFFSET.x,
    NOI_OFFSET.y + WOMAN_HAND_ITEM_OFFSET.y
  );
  rig.addChild(womanHandItem);

  // Male rider image on the bike
  const man = PIXI.Sprite.from("/assets/men-removebg-preview.png");
  man.anchor.set(0.1, 1);
  man.scale.set(0.35);
  const MAN_OFFSET = { x: -9, y: -bike.height * 0.4 };
  man.position.set(MAN_OFFSET.x, MAN_OFFSET.y);

  // Hand image positioned on top of the male rider
  const hand = PIXI.Sprite.from("/assets/theek.png");
  hand.anchor.set(0.5, 0.6);
  hand.scale.set(0.3);
  const HAND_OFFSET = { x: 7, y: -man.height * 0.7 };
  hand.position.set(
    MAN_OFFSET.x + HAND_OFFSET.x,
    MAN_OFFSET.y + HAND_OFFSET.y
  );
  rig.addChild(hand);

  // Additional hands in the same position as the main hand
  const hand1 = PIXI.Sprite.from("/assets/hand_mod1-removebg-preview.png");
  hand1.anchor.set(0.9, 0.5);
  hand1.scale.set(0.3);
  hand1.position.set(
    MAN_OFFSET.x + HAND_OFFSET.x,
    MAN_OFFSET.y + HAND_OFFSET.y
  );
  rig.addChild(hand1);
  hand1.visible = false;

  const hand2 = PIXI.Sprite.from("/assets/hand_mod-removebg-preview.png");
  hand2.anchor.set(0.6, 0.6);
  hand2.scale.set(0.3);
  hand2.position.set(
    MAN_OFFSET.x + HAND_OFFSET.x,
    MAN_OFFSET.y + HAND_OFFSET.y
  );
  hand2.rotation = -0.3;
  rig.addChild(hand2);
  hand2.visible = false;

  // Extra leg images near back of bike (shown after all animations)
  const legTop2 = PIXI.Sprite.from("/assets/leg_top2-removebg-preview.png");
  legTop2.anchor.set(0.5, 1);
  legTop2.scale.set(0.6);
  const LEG_TOP_OFFSET = { x: BACK_WHEEL.x - 100, y: BACK_WHEEL.y - 80 };
  legTop2.position.set(LEG_TOP_OFFSET.x, LEG_TOP_OFFSET.y);
  rig.addChild(legTop2);
  legTop2.visible = false;

  const legTop = PIXI.Sprite.from("/assets/leg_top-removebg-preview.png");
  legTop.anchor.set(0.5, 1);
  legTop.scale.set(0.6);
  legTop.position.set(LEG_TOP_OFFSET.x + 20, LEG_TOP_OFFSET.y + 5);
  rig.addChild(legTop);
  legTop.visible = false;

  const leg = PIXI.Sprite.from("/assets/leg-removebg-preview.png");
  leg.anchor.set(0.5, 1);
  leg.scale.set(0.6);
  leg.position.set(LEG_TOP_OFFSET.x + 35, LEG_TOP_OFFSET.y + 10);
  rig.addChild(leg);
  leg.visible = false;

  // Head image positioned behind the male rider's body
  const head = PIXI.Sprite.from("/assets/men_head-removebg-preview.png");
  head.anchor.set(-0.7, 1);
  head.scale.set(0.3);
  const HEAD_OFFSET = { x: 14, y: -man.height * 0.9 };
  head.position.set(
    MAN_OFFSET.x + HEAD_OFFSET.x,
    MAN_OFFSET.y + HEAD_OFFSET.y
  );
  // Add head first so the body renders above it
  rig.addChild(head);
  rig.addChild(man);

  // Ensure rider is above bike and wheels in z order
  rig.setChildIndex(noi, rig.children.length - 1);
  rig.setChildIndex(womanHead, rig.children.length - 1);
  rig.setChildIndex(fa1, rig.children.length - 1);
  rig.setChildIndex(fa2, rig.children.length - 1);
  rig.setChildIndex(fa3, rig.children.length - 1);
  rig.setChildIndex(man, rig.children.length - 1);
  rig.setChildIndex(womanHandItem, rig.children.length - 1);
  rig.setChildIndex(hand, rig.children.length - 1);
  rig.setChildIndex(hand1, rig.children.length - 1);
  rig.setChildIndex(hand2, rig.children.length - 1);

  // Position the whole rig on screen (ground)
  rig.x = -600;
  rig.y = app.screen.height * 0.85;

  // Trash can in front of the bike (static, not moving with rig)
  const bin = PIXI.Sprite.from("/assets/dustbin-removebg-preview.png");
  bin.anchor.set(1.5, 1);
  bin.scale.set(0.4);
  bin.position.set(app.screen.width * 0.65, app.screen.height * 0.85);
  app.stage.addChild(bin);

  // 3) Rotate wheels (constant rotation)
  const wheelSpin = gsap.to([frontWheel, backWheel], {
    rotation: Math.PI * 2,
    duration: 0.6,     // smaller = faster spin
    ease: "none",
    repeat: -1,
  });

  // Move the whole bike to the right and stop at 70% (right edge)
  const stopRightEdge = app.screen.width * 0.7;
  const stopX = stopRightEdge - (bike.width * 0.5);

  const moveDuration = 3.5;
  const hideLead = 2;
  const travel = gsap.timeline();
  travel.to(rig, {
    x: stopX,
    duration: moveDuration,
    ease: "power2.out",
  });
  travel.call(
    () => {
      const headSwap = gsap.timeline();
      headSwap
        .set(womanHead, { visible: false })
        .set([fa1, fa2, fa3], { visible: false })
        .set(fa1, { visible: true })
        .to({}, { duration: 0.1 })
        .set(fa1, { visible: false })
        .set(fa2, { visible: true })
        .to({}, { duration: 4.5 })
        .set(fa2, { visible: false })
        .set(fa3, { visible: true });

      const handSwap = gsap.timeline();
      const WOMAN_HAND_ITEM_DURS = [0.2, 0.2, 0.2, 0.2];
      handSwap
        .set(hand, { visible: false })
        .set([hand1, hand2], { visible: false })
        .set(hand2, { visible: true })
        .to(womanHandItem, {
          x: hand2.x-25,
          y: hand2.y-3,
          duration: WOMAN_HAND_ITEM_DURS[0],
          ease: "none",
        }, "<")
        .to({}, { duration: 1 })
        .set(hand2, { visible: false })
        .set(hand1, { visible: true })
        .to(womanHandItem, {
          x: hand1.x-60,
          y: hand1.y+10,
          duration: WOMAN_HAND_ITEM_DURS[1],
          ease: "none",
        }, "<")
        .to({}, { duration: 1 })
        .set(hand1, { visible: false })
        .set(hand2, { visible: true })
        .to(womanHandItem, {
          x: hand2.x-25,
          y: hand2.y-3,
          duration: WOMAN_HAND_ITEM_DURS[2],
          ease: "none",
        }, "<")
        .to({}, { duration: 1 })
        .set(hand2, { visible: false })
        .set(hand1, { visible: true })
        .to(womanHandItem, {
          x: hand1.x-60,
          y: hand1.y+10,
          duration: WOMAN_HAND_ITEM_DURS[3],
          ease: "none",
        }, "<")
          .to({}, { duration: 1 })
          .set(hand1, { visible: false })
          .set(hand2, { visible: true })
            .to(womanHandItem, {
              x: hand2.x-25,
              y: hand2.y-3,
              duration: WOMAN_HAND_ITEM_DURS[0],
              ease: "none",
            }, "<");

      gsap.delayedCall(handSwap.totalDuration(), () => {
        legTop2.visible = true;
        legTop.visible = false;
        gsap.timeline()
          .to({}, { duration: 0.8 })
          .set(legTop2, { visible: false })
          .set(legTop, { visible: true })
          .to({}, { duration: 0.8 })
          .set(legTop, { visible: false })
          .set(leg, { visible: true });
      });
    },
    [],
    moveDuration
  );
  travel.call(
    () => {
      wheelSpin.kill();
      frontWheel.visible = false;
      backWheel.visible = false;
    },
    [],
    moveDuration - hideLead
  );

  window.addEventListener("resize", () => {
    rig.y = app.screen.height * 0.85;
  });
})();
