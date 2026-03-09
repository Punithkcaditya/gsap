import { gsap } from "gsap";
import * as THREE from "https://unpkg.com/three@0.154.0/build/three.module.js";
import { GLTFLoader }    from "https://unpkg.com/three@0.154.0/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "https://unpkg.com/three@0.154.0/examples/jsm/controls/OrbitControls.js";

// ─────────────────────────────────────────────────────────────────────────────
// COAT CONFIG
// ─────────────────────────────────────────────────────────────────────────────

const coats = [
  {
    wrap: document.getElementById("coatWrap"),
    imgUrl: "/assets/coat-removebg-preview.png",
    attachedSide: "left",
    placement: "center1",
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap2"),
    imgUrl: "/assets/coat-2-removebg-preview.png",
    attachedSide: "left",
    placement: "right",
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap3"),
    imgUrl: "/assets/Coat-3-removebg-preview.png",
    attachedSide: "right",
    placement: "left2",
    scaleFactor: 0.4,
    top: 170,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap4"),
    imgUrl: "/assets/coat-4-removebg-preview.png",
    attachedSide: "left-la",
    placement: "center-la",
    scaleFactor: 0.7,
    top: 180,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap5"),
    imgUrl: "/assets/Coat-5-removebg-preview.png",
    attachedSide: "left",
    placement: "center-le",
    scaleFactor: 0.7,
    top: 140,
    zIndex: 1,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap6"),
    imgUrl: "/assets/face-removebg-preview.png",
    attachedSide: "left",
    placement: "center-li",
    top: 112,
    scaleFactor: 0.15,
    disableWind: true,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap7"),
    imgUrl: "/assets/hair-removebg-preview.png",
    attachedSide: "left",
    placement: "center-ls",
    top: 125,
    scaleFactor: 0.1,
    zIndex: 2,
    baseRotation: -8,
    windPreset: "hair",
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap8"),
    imgUrl: "/assets/removebg-preview.png",
    attachedSide: "left",
    placement: "center-lt",
    top: 150,
    scaleFactor: 0.10,
    zIndex: 13,
    windPreset: "hair",
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap9"),
    imgUrl: "/assets/collar8-removebg-preview.png",
    attachedSide: "left",
    placement: "center-lr",
    top: 130,
    scaleFactor: 0.15,
    zIndex: 11,
    windPreset: "hair",
    windDurationScale: 0.5,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap10"),
    imgUrl: "/assets/h2-removebg-preview.png",
    attachedSide: "left",
    placement: "center-lp",
    top: 123,
    scaleFactor: 0.05,
    zIndex: 3,
    windPreset: "hair",
    windDurationScale: 0.5,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap11"),
    imgUrl: "/assets/hair3-removebg-preview.png",
    attachedSide: "left",
    placement: "center-lg",
    top: 112,
    scaleFactor: 0.08,
    zIndex: 4,
    windPreset: "hair",
    windDurationScale: 0.6,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap12"),
    imgUrl: "/assets/hair4-removebg-preview.png",
    attachedSide: "left",
    placement: "center-lm",
    top: 110,
    scaleFactor: 0.08,
    zIndex: 5,
    windPreset: "hair",
    windDurationScale: 0.6,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap13"),
    imgUrl: "/assets/hair5-removebg-preview.png",
    attachedSide: "left",
    placement: "center-ld",
    top: 100,
    scaleFactor: 0.08,
    zIndex: 6,
    windPreset: "coat",
    windDurationScale: 0.6,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap14"),
    imgUrl: "/assets/hair6-removebg-preview.png",
    attachedSide: "left",
    placement: "center-lb",
    top: 76,
    scaleFactor: 0.15,
    zIndex: 7,
    windPreset: "coat",
    windDurationScale: 0.6,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap15"),
    imgUrl: "/assets/hair8-removebg-preview.png",
    attachedSide: "left",
    placement: "center-lb",
    top: 83,
    scaleFactor: 0.13,
    zIndex: 8,
    windPreset: "coat",
    windDurationScale: 0.6,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap16"),
    imgUrl: "/assets/hair9.png",
    attachedSide: "left",
    placement: "center-lq",
    top: 74,
    scaleFactor: 0.19,
    zIndex: 9,
    baseRotation: -400,
    windPreset: "coat",
    windDurationScale: 0.5,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap17"),
    imgUrl: "/assets/patch-removebg-preview.png",
    attachedSide: "left",
    placement: "center-lk",
    top: 80,
    scaleFactor: 0.7,
    zIndex: -1,
    windPreset: "coat",
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap18"),
    imgUrl: "/assets/hair9-removebg-preview.png",
    attachedSide: "left",
    placement: "center-lv",
    top: 70,
    scaleFactor: 0.29,
    zIndex: 12,
    windPreset: "coat",
    windDurationScale: 0.5,
    baseRotation: -15.5,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap19"),
    imgUrl: "/assets/hair10-removebg-preview-removebg-preview.png",
    attachedSide: "left",
    placement: "center-lx",
    top: 112,
    scaleFactor: 0.12,
    zIndex: 13,
    windPreset: "coat",
    windDurationScale: 0.5,
    baseRotation: -12,
    targetViewportHeight: 0.5,
  },
  {
    wrap: document.getElementById("coatWrap20"),
    imgUrl: "/assets/hair11.png",
    attachedSide: "left",
    placement: "center-lu",
    top: 115,
    scaleFactor: 0.1,
    zIndex: 14,
    windPreset: "coat",
    windDurationScale: 0.8,
    baseRotation: 1,
    targetViewportHeight: 0.5,
  },
].filter((item) => item.wrap);

const defaultStripsCount = 18;
const defaultStripOverlap = 2;
const sceneTopMargin = 40;
let   resizeTimer;

// ─────────────────────────────────────────────────────────────────────────────
// SHARED GLOBAL WIND STATE
// Both the coat strip animations and the lightning system read from this
// single object, so every gust is perfectly synchronised across both systems.
// ─────────────────────────────────────────────────────────────────────────────
export const wind = { strength: 0.15 };

function scheduleNextGust() {
  const gustStrength = gsap.utils.random(0.35, 1.0);
  const riseTime     = gsap.utils.random(0.3, 0.8);
  const holdTime     = gsap.utils.random(0.1, 0.5);
  const fallTime     = gsap.utils.random(0.6, 1.8);
  const pauseTime    = gsap.utils.random(0.8, 3.5);

  const tl = gsap.timeline({ onComplete: scheduleNextGust });
  tl.to(wind, { strength: gustStrength,                    duration: riseTime,   ease: "power2.in"   })
    .to(wind, { strength: gustStrength * 0.85,             duration: holdTime,   ease: "sine.inOut"  })
    .to(wind, { strength: gsap.utils.random(0.08, 0.25),   duration: fallTime,   ease: "power3.out"  })
    .to(wind, { strength: wind.strength,                   duration: pauseTime,  ease: "none"        });
}
scheduleNextGust();

// ─────────────────────────────────────────────────────────────────────────────
// COAT HELPERS
// ─────────────────────────────────────────────────────────────────────────────

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img   = new Image();
    img.onload  = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src     = src;
  });
}

function getFittedSize(imgWidth, imgHeight, scaleFactor = 1, targetViewportHeight = null) {
  const maxWidth = Math.min(360, window.innerWidth * 0.75) * scaleFactor;
  const viewportHeightCap =
    typeof targetViewportHeight === "number"
      ? window.innerHeight * targetViewportHeight
      : Math.min(620, window.innerHeight * 0.85);
  const maxHeight = viewportHeightCap * scaleFactor;
  const scale     = Math.min(maxWidth / imgWidth, maxHeight / imgHeight);
  return {
    width:  Math.round(imgWidth  * scale),
    height: Math.round(imgHeight * scale),
  };
}

function edgeBoostAt(index, count, attachedSide) {
  const across       = index / (count - 1);
  const fromAttached = attachedSide === "left" ? across : 1 - across;
  return gsap.utils.clamp(0, 1, Math.pow(fromAttached, 1.6));
}

function getStripSettings(coat, width) {
  const requestedCount = coat.stripsCount ?? defaultStripsCount;
  const minStripWidth = coat.minStripWidth ?? (coat.windPreset === "hair" ? 6 : 4);
  const computedCount = Math.max(4, Math.floor(width / minStripWidth));
  const count = Math.max(4, Math.min(requestedCount, computedCount));
  const overlap = coat.stripOverlap ?? (coat.windPreset === "hair" ? 3 : defaultStripOverlap);
  return { count, overlap };
}

function placeWrap(wrap, width, height, placement, top, zIndex) {
  wrap.style.position = "fixed";
  wrap.style.zIndex   = `${typeof zIndex === "number" ? zIndex : 10}`;
  const centeredTop   = Math.max(0, Math.round((window.innerHeight - height) / 2));
  const baseTop       = typeof top === "number" ? top : centeredTop;
  wrap.style.top      = `${baseTop + sceneTopMargin}px`;

  const rightOffsets = {
    center1:        { right: "auto",  left: "520px" },
    left2:        { right: "auto",  left: "590px" },
    left:        { right: "auto",  left: "650px" },
    right:       { right: "500px", left: "auto"  },
    "center-la": { right: "500px", left: "auto"  },
    "center-le": { right: "530px", left: "auto"  },
    "center-li": { right: "615px", left: "auto"  },
    "center-ls": { right: "610px", left: "auto"  },
    "center-lt": { right: "600px", left: "auto"  },
    "center-lr": { right: "610px", left: "auto"  },
    "center-lp": { right: "610px", left: "auto"  },
    "center-lg": { right: "608px", left: "auto"  },
    "center-lm": { right: "600px", left: "auto"  },
    "center-ld": { right: "600px", left: "auto"  },
    "center-lb": { right: "600px", left: "auto"  },
    "center-lq": { right: "615px", left: "auto"  },
    "center-lk": { right: "555px", left: "auto"  },
    "center-lv": { right: "609px", left: "auto"  },
    "center-lx": { right: "637px", left: "auto"  },
    "center-lu": { right: "630px", left: "auto"  },
  };

  if (rightOffsets[placement]) {
    wrap.style.right = rightOffsets[placement].right;
    wrap.style.left  = rightOffsets[placement].left;
    return;
  }
  wrap.style.left  = `${Math.max(0, Math.round((window.innerWidth - width) / 2))}px`;
  wrap.style.right = "auto";
}

function buildStrips(coat, width, height) {
  const { wrap, imgUrl } = coat;
  if (!wrap) return [];
  const { count, overlap } = getStripSettings(coat, width);

  const oldStrips = Array.from(wrap.querySelectorAll(".coatStrip"));
  gsap.killTweensOf(oldStrips);
  gsap.killTweensOf(wrap);
  wrap.replaceChildren();

  wrap.style.width           = `${width}px`;
  wrap.style.height          = `${height}px`;
  wrap.style.backgroundImage = `url(${imgUrl})`;
  wrap.style.backgroundSize  = `${width}px ${height}px`;

  const created = [];
  for (let i = 0; i < count; i++) {
    const start     = Math.round((i       * width) / count);
    const end       = Math.round(((i + 1) * width) / count);
    const left      = Math.max(0,     start - overlap);
    const right     = Math.min(width, end   + overlap);
    const drawWidth = Math.max(1, right - left);

    const strip                    = document.createElement("div");
    strip.className                = "coatStrip";
    strip.style.left               = `${left}px`;
    strip.style.width              = `${drawWidth}px`;
    strip.style.backgroundImage    = `url(${imgUrl})`;
    strip.style.backgroundSize     = `${width}px ${height}px`;
    strip.style.backgroundPosition = `${-left}px 0px`;
    wrap.appendChild(strip);
    created.push(strip);
  }
  return created;
}

function animateStrips(coat, stripEls) {
  if (coat.disableWind) return;

  const { wrap, attachedSide, placement } = coat;
  const stripCount       = Math.max(2, stripEls.length);
  const isHair           = coat.windPreset === "hair";
  const durationScale    = coat.windDurationScale ?? 0.5;
  const baseRotation     = coat.baseRotation ?? 0;
  const isRightPlacement = placement === "right";
  const phaseOffsets     = stripEls.map((_, i) => i * (isHair ? 0.018 : 0.045) * durationScale);

  stripEls.forEach((el, i) => {
    const boost = edgeBoostAt(i, stripCount, attachedSide);
    const phase = phaseOffsets[i];
    const dir   = i % 2 === 0 ? 1 : -1;

    gsap.set(el, { force3D: true });

    gsap.to(el, {
      duration:      gsap.utils.random(isHair ? 0.55 : 1.4, isHair ? 0.9 : 2.2) * durationScale,
      repeat:        -1,
      repeatRefresh: true,
      yoyo:          true,
      ease:          "sine.inOut",
      delay:         phase,
      skewY:    () => { const b = isHair ? dir*(0.2+0.8*boost)  : dir*(0.7+2.8*boost);  return b*(0.5+0.5*wind.strength); },
      rotation: () => { const b = isHair ? dir*(0.25+0.9*boost) : dir*(0.9+2.8*boost);  return b*(0.5+0.5*wind.strength); },
      x:        () => { const b = isHair ? dir*(0.08+0.28*boost): dir*(0.2+0.5*boost);   return b*(0.4+0.6*wind.strength); },
      transformOrigin: "50% 10%",
    });

    gsap.to(el, {
      duration:      gsap.utils.random(isHair ? 0.08 : 0.15, isHair ? 0.18 : 0.32) * durationScale,
      repeat:        -1,
      repeatRefresh: true,
      yoyo:          true,
      ease:          "sine.inOut",
      delay:         phase * 0.6,
      y:    () => { const j = isHair ? dir*(0.1+0.3*boost) : dir*(0.5+1.5*boost); return j*wind.strength; },
      ...(isHair ? {} : { skewX: () => gsap.utils.random(-0.3, 0.3)*boost*wind.strength }),
      transformOrigin: "50% 10%",
    });

    if (!isHair) {
      const burstLoop = () => {
        const delay    = gsap.utils.random(0.4, 1.8);
        const burstRot = gsap.utils.random(-0.4, 0.4) * boost * wind.strength;
        gsap.to(el, {
          rotation: `+=${burstRot}`, duration: gsap.utils.random(0.1, 0.25),
          ease: "power1.out", delay, yoyo: true, repeat: 1,
          transformOrigin: "50% 10%", onComplete: burstLoop,
        });
      };
      setTimeout(burstLoop, phase * 1000 + Math.random() * 600);
    }
  });

  const gustMag   = isRightPlacement ? -1 : 1;
  const xRange    = isHair ? 2.2 : 8;
  const rotRange  = isHair ? 0.35 : 2.2;
  let   swayAngle = 0;
  const swaySpeed = isHair ? 0.012 : 0.007;

  gsap.ticker.add(() => {
    swayAngle += swaySpeed * durationScale;
    const sway = Math.sin(swayAngle);
    const w    = wind.strength;
    gsap.to(wrap, {
      x:               gustMag * (xRange   * w + sway * xRange   * 0.18 * w),
      rotation:        baseRotation + gustMag * (rotRange * w + sway * rotRange * 0.25 * w),
      duration:        isHair ? 0.35 : 0.55,
      ease:            "power1.out",
      overwrite:       "auto",
      transformOrigin: "50% 10%",
    });
  });
}

function initCoat(coat, image) {
  if (!coat.wrap || !image?.naturalWidth || !image?.naturalHeight) return;
  const scaleFactor = coat.scaleFactor ?? (coat.placement === "center" ? 1 : 0.9);
  const { width, height } = getFittedSize(
    image.naturalWidth, image.naturalHeight, scaleFactor, coat.targetViewportHeight,
  );
  placeWrap(coat.wrap, width, height, coat.placement, coat.top, coat.zIndex);
  gsap.set(coat.wrap, { x: 0, rotation: coat.baseRotation ?? 0, transformOrigin: "50% 10%" });
  const stripEls = buildStrips(coat, width, height);
  animateStrips(coat, stripEls);
}

if (coats.length > 0) {
  Promise.all(
    coats.map((coat) =>
      loadImage(coat.imgUrl)
        .then((image) => ({ coat, image }))
        .catch((err) => { coat.wrap.textContent = err.message; return null; }),
    ),
  ).then((loaded) => {
    const active    = loaded.filter(Boolean);
    if (active.length === 0) return;
    const renderAll = () => active.forEach(({ coat, image }) => initCoat(coat, image));
    renderAll();
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(renderAll, 140);
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// LIGHTNING BACKGROUND
//
// Integration points with the coat system:
//   1. wind.strength → scales lightning frequency and cloud speed
//   2. Canvas injected at z-index: 0, behind all coat elements
//   3. pointer-events: none so coat interactions pass through
// ─────────────────────────────────────────────────────────────────────────────

const lightningCanvas = document.createElement("canvas");
lightningCanvas.style.cssText = `
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  width: 100%;
  height: 100%;
`;
document.body.prepend(lightningCanvas);

lightningCanvas.width  = window.innerWidth;
lightningCanvas.height = window.innerHeight;

const lCtx = lightningCanvas.getContext("2d");

const LEFT  = "LEFT";
const RIGHT = "RIGHT";
const getDir = () => (Math.random() < 0.5 ? LEFT : RIGHT);

class Cloud {
  constructor(x, y) {
    this.x     = x;
    this.y     = y;
    this.size  = Math.floor(Math.random() * 30);
    this.clr   = "silver";
    this.dir   = getDir();
    this.speed = Math.floor(Math.random() * 2) + 1;
  }

  moveLeft()  { this.x -= this.speed; }
  moveRight() { this.x += this.speed; }

  update() {
    if      (this.x <= 0)                      this.dir = RIGHT;
    else if (this.x >= lightningCanvas.width)  this.dir = LEFT;
    if (this.dir === LEFT) this.moveLeft();
    else                   this.moveRight();
  }

  drawRoot(x, y, col) {
    let sx = x, sy = y,
        ex = sx + Math.floor(Math.random() * 50) - 15,
        ey = sy + Math.floor(Math.random() * 30);
    const limit = Math.floor(Math.random() * 20);
    for (let i = 0; i < limit; i++) {
      lCtx.beginPath();
      lCtx.strokeStyle = col;
      lCtx.lineWidth   = 1;
      lCtx.moveTo(sx, sy);
      lCtx.lineTo(ex, ey);
      lCtx.stroke();
      sx = ex; sy = ey;
      ex = sx + Math.floor(Math.random() * 50) - 15;
      ey = sy + Math.floor(Math.random() * 30);
    }
  }

  drawLightning(color) {
    // Screen flash — intensity scales with current wind gust strength
    lCtx.fillStyle = `rgba(255, 255, 255, ${0.05 + wind.strength * 0.1})`;
    lCtx.fillRect(0, 0, lightningCanvas.width, lightningCanvas.height);

    let sx = this.x, sy = this.y,
        ex = sx + Math.floor(Math.random() * 30) - 15,
        ey = sy + Math.floor(Math.random() * 30);
    const limit = Math.floor(Math.random() * lightningCanvas.height);

    for (let i = 0; i < limit; i++) {
      lCtx.beginPath();
      lCtx.strokeStyle = color;
      lCtx.lineWidth   = 3;
      lCtx.moveTo(sx, sy);
      lCtx.lineTo(ex, ey);
      lCtx.stroke();

      sx = ex; sy = ey;
      ex = sx + Math.floor(Math.random() * 30) - 15;
      ey = sy + Math.floor(Math.random() * 30);

      if (Math.random() * 1000 < 50) {
        this.drawRoot(sx, sy, color);
      }
    }
  }

  draw() {
    lCtx.beginPath();
    lCtx.fillStyle = this.clr;
    lCtx.arc(this.x, this.y - 1, this.size, 0, Math.PI * 2);
    lCtx.fill();

    // Lightning chance scales up with wind gusts — stormy gusts bring more strikes
    const chance = 0.0003 + wind.strength * 0.0004;
    if (Math.random() < chance) {
      this.drawLightning("silver");
    }
  }
}

// Populate clouds across the top of the canvas
const clouds = [];
for (let i = 0; i < lightningCanvas.width; i += Math.floor(Math.random() * 10) + 1) {
  clouds.push(new Cloud(i, 0));
}

// Fog overlay element — sits above canvas, below coat elements
const fog = document.createElement("div");
fog.style.cssText = `
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 80px;
  backdrop-filter: blur(20px);
  z-index: 3;
  pointer-events: none;
`;
document.body.appendChild(fog);

// Animation loop
function animateLightning() {
  lCtx.fillStyle = "black";
  lCtx.fillRect(0, 0, lightningCanvas.width, lightningCanvas.height);

  lCtx.shadowColor = "aliceblue";
  lCtx.shadowBlur  = 10;

  for (const cloud of clouds) {
    cloud.draw();
    cloud.update();
  }

  requestAnimationFrame(animateLightning);
}

animateLightning();

window.addEventListener("resize", () => {
  lightningCanvas.width  = window.innerWidth;
  lightningCanvas.height = window.innerHeight;
});

// ─────────────────────────────────────────────────────────────────────────────
// AUTUMN TREE  (Three.js r154 — instanced leaf shader)
//
// Integration points with the coat system:
//   1. wind.strength → scales noise scroll speed and falling leaf velocity
//   2. Canvas injected at z-index: 2, above lightning but below fog (z-index 3)
//      and far below coat elements (z-index 20+)
//   3. pointer-events: none so coat interactions pass through
// ─────────────────────────────────────────────────────────────────────────────

const leavesVS = /*glsl*/`
    uniform sampler2D uNoiseMap;
    uniform vec3 uBoxMin, uBoxSize, uRaycast;
    uniform float uTime;
    varying vec3 vObjectPos, vNormal, vWorldNormal;
    varying float vCloseToGround;

    vec4 getTriplanar(sampler2D tex){
      vec4 xPixel = texture(tex, (vObjectPos.xy + uTime) / 3.);
      vec4 yPixel = texture(tex, (vObjectPos.yz + uTime) / 3.);
      vec4 zPixel = texture(tex, (vObjectPos.zx + uTime) / 3.);
      vec4 combined = (xPixel + yPixel + zPixel) / 6.0;
      combined.xyz = combined.xyz * vObjectPos;
      return combined;
    }

    void main(){
      mat4 mouseDisplace = mat4(1.);
      vec3 vWorldPos = vec3(modelMatrix * instanceMatrix * mouseDisplace * vec4(position, 1.));
      vCloseToGround = clamp(vWorldPos.y, 0., 1.);
      float offset = clamp(0.8 - distance(uRaycast, instanceMatrix[3].xyz), 0., 999.);
      offset = (pow(offset, 0.8) / 2.0) * vCloseToGround;
      mouseDisplace[3].xyz = vec3(offset);
      vNormal = normalMatrix * mat3(instanceMatrix) * mat3(mouseDisplace) * normalize(normal);
      vWorldNormal = vec3(modelMatrix * instanceMatrix * mouseDisplace * vec4(normal, 0.));
      vObjectPos = ((vWorldPos - uBoxMin) * 2.) / uBoxSize - vec3(1.0);
      vec4 noiseOffset = getTriplanar(uNoiseMap) * vCloseToGround;
      vec4 newPos = instanceMatrix * mouseDisplace * vec4(position, 1.);
      newPos.xyz = newPos.xyz + noiseOffset.xyz;
      gl_Position = projectionMatrix * modelViewMatrix * newPos;
    }
  `;

  const leavesFS = /*glsl*/`
    #include <common>
    #include <lights_pars_begin>
    uniform vec3 uColorA, uColorB, uColorC;
    uniform float uTime;
    varying vec3 vObjectPos, vNormal, vWorldNormal;
    varying float vCloseToGround;

    vec3 mix3(vec3 v1, vec3 v2, vec3 v3, float fa){
      vec3 m;
      fa > 0.7 ? m = mix(v2, v3, (fa - .5) * 2.) : m = mix(v1, v2, fa * 2.);
      return m;
    }
    float getPosColors(){
      float p = smoothstep(0.2, 0.8, distance(vec3(0.), vObjectPos));
      p = p * (-(vWorldNormal.g / 2.) + 0.5) * (-vObjectPos.y / 9. + 0.5);
      return p;
    }
    float getDiffuse(){
      float intensity = 0.0;
      for (int i = 0; i < directionalLights.length(); i++){
        intensity = dot(directionalLights[i].direction, vNormal);
        intensity = smoothstep(0.55, 1., intensity) * 0.2
                    + pow(smoothstep(0.55, 1., intensity), 0.5);
      }
      return intensity;
    }
    void main(){
      float gradMap = (getPosColors() + getDiffuse()) * vCloseToGround / 2.;
      vec4 c = vec4(mix3(uColorA, uColorB, uColorC, gradMap), 1.0);
      gl_FragColor = vec4(pow(c.xyz, vec3(0.454545)), c.w);
    }
  `;

  // Transparent canvas layered above lightning, below fog/coat
  const treeCanvas = document.createElement("canvas");
  treeCanvas.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    width: 100%;
    height: 100%;
  `;
  document.body.appendChild(treeCanvas);

  const scene    = new THREE.Scene();
  const loader   = new GLTFLoader();
  const camera   = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.001, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas: treeCanvas, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  const controls  = new OrbitControls(camera, renderer.domElement);
  const dummy     = new THREE.Object3D();
  const matrix    = new THREE.Matrix4();
  const pointer   = new THREE.Vector2();
  const raycaster = new THREE.Raycaster();
  const dlight    = new THREE.DirectionalLight(0xcccccc, 1.8);
  const tree      = { group: new THREE.Group() };
  const TREE_X    = -3;

  const noiseMap = new THREE.TextureLoader().load(
    "https://raw.githubusercontent.com/ceramicSoda/treeshader/main/assets/noise.png"
  );
  noiseMap.wrapS = noiseMap.wrapT = THREE.RepeatWrapping;
  const rayPlane = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), undefined);
  rayPlane.visible = false;

  const leavesMat = new THREE.ShaderMaterial({
    lights: true,
    side: THREE.DoubleSide,
    uniforms: {
      ...THREE.UniformsLib.lights,
      uTime:     { value: 0 },
      uColorA:   { value: new THREE.Color(0xb45252) },
      uColorB:   { value: new THREE.Color(0xd3a068) },
      uColorC:   { value: new THREE.Color(0xede19e) },
      uBoxMin:   { value: new THREE.Vector3() },
      uBoxSize:  { value: new THREE.Vector3(10, 10, 10) },
      uRaycast:  { value: new THREE.Vector3() },
      uNoiseMap: { value: noiseMap },
    },
    vertexShader:   leavesVS,
    fragmentShader: leavesFS,
  });

  loader.loadAsync("https://raw.githubusercontent.com/ceramicSoda/treeshader/main/assets/tree.glb")
    .then(obj => {
      tree.pole = obj.scene.getObjectByName("Pole");
      tree.pole.material = new THREE.MeshToonMaterial({ map: tree.pole.material.map });

      tree.crown = obj.scene.getObjectByName("Leaves");
      const bbox = new THREE.Box3().setFromObject(tree.crown);
      leavesMat.uniforms.uBoxMin.value.copy(bbox.min);
      leavesMat.uniforms.uBoxSize.value.copy(bbox.getSize(new THREE.Vector3()));

      tree.leavesCount  = tree.crown.geometry.attributes.position.count;
      tree.deadID       = [];
      tree.leafGeometry = obj.scene.getObjectByName("Leaf").geometry;
      tree.leaves       = new THREE.InstancedMesh(tree.leafGeometry, leavesMat, tree.leavesCount);

      for (let i = 0; i < tree.leavesCount; i++) {
        const pa = tree.crown.geometry.attributes.position.array;
        const na = tree.crown.geometry.attributes.normal.array;
        dummy.position.set(pa[i * 3], pa[i * 3 + 1], pa[i * 3 + 2]);
        dummy.lookAt(pa[i*3] + na[i*3], pa[i*3+1] + na[i*3+1], pa[i*3+2] + na[i*3+2]);
        dummy.scale.setScalar(Math.random() * 0.2 + 0.8);
        dummy.updateMatrix();
        tree.leaves.setMatrixAt(i, dummy.matrix);
      }
      tree.group.add(tree.pole, tree.leaves);
      for (let i = 0; i < 24; i++)
        tree.deadID.push(Math.floor(Math.random() * tree.leavesCount));
    })
    .catch(err => console.error("[tree shader] Failed to load tree.glb", err));

  dlight.position.set(3, 6, -3);
  dlight.lookAt(0, 2.4, 0);

  tree.group.position.set(TREE_X, -0.3, 0);
  camera.position.set(4 + TREE_X, 1, -12);

  controls.target.set(TREE_X - 8, 2.4, 0);
  controls.maxPolarAngle = Math.PI * 0.5;
  controls.enableDamping = false;
  controls.autoRotate    = false;
  controls.enablePan     = false;
  controls.enableRotate  = false;
  controls.enableZoom    = false;
  controls.touches       = { TWO: THREE.TOUCH.ROTATE };

  scene.add(dlight, tree.group, rayPlane);

  function animateTree() {
    requestAnimationFrame(animateTree);

    // Wind integration: scroll speed scales with wind.strength
    leavesMat.uniforms.uTime.value += 0.005 + wind.strength * 0.012;

    if (tree.deadID && tree.leaves) {
      tree.deadID = tree.deadID.filter(i => {
        if (i == null) return false;
        tree.leaves.getMatrixAt(i, matrix);
        matrix.decompose(dummy.position, dummy.rotation, dummy.scale);
        if (dummy.position.y > -0.3) {
          // Stronger wind makes leaves fall faster and drift further
          const flyLeft  = (i % 5 < 2);
          const fallSpeed = (flyLeft ? 0.02 : 0.04) * (1 + wind.strength * 0.8);
          const driftX    = (flyLeft ? -(Math.random() * 0.15 + 0.08) : (Math.random() / 5 - 0.11))
                            * (1 + wind.strength);
          dummy.position.y -= fallSpeed;
          dummy.position.x += driftX;
          dummy.position.z += (Math.random() / 5 - 0.11) * (1 + wind.strength * 0.5);
          dummy.rotation.x += flyLeft ? 0.12 : 0.2;
          dummy.rotation.z += flyLeft ? 0.08 : 0;
          dummy.updateMatrix();
          tree.leaves.setMatrixAt(i, dummy.matrix);
          return true;
        }
        return false;
      });
      tree.leaves.instanceMatrix.needsUpdate = true;
    }

    controls.update();
    renderer.render(scene, camera);
  }

  animateTree();

  // Mouse interaction — hover near leaves to scatter them
  document.addEventListener("mousemove", e => {
    if (!tree.leaves) return;
    pointer.set(
      (e.clientX / window.innerWidth)  *  2 - 1,
      (e.clientY / window.innerHeight) * -2 + 1
    );
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects([tree.leaves, rayPlane]);
    if (hits[0]) {
      rayPlane.position.copy(hits[0].point).multiplyScalar(0.9);
      rayPlane.lookAt(camera.position);
      leavesMat.uniforms.uRaycast.value = hits[0].point;
      if (Math.random() * 5 > 3) tree.deadID.push(hits[0].instanceId);
    }
  });

  // Periodically shed leaves — rate scales with wind strength
  (function killRandom() {
    if (tree.deadID != null)
      tree.deadID.push(Math.floor(Math.random() * tree.leavesCount));
    setTimeout(killRandom, Math.random() * 1500 * (1 - wind.strength * 0.5));
  })();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });