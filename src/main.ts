import { Application, Graphics } from "pixi.js";

async function init() {
  const app = new Application();
  await app.init({
    width: 1280,
    height: 720,
    background: 0x0000ff,
  });

  const element = document.getElementById("pixi-container");
  element?.appendChild(app.canvas);

  const rect = new Graphics().rect(0, 0, 200, 200).fill(0xff0000);
  rect.x = 540;
  rect.y = 360;
  const rect2 = new Graphics().rect(0, 0, 100, 100).fill(0x00ff00);
  rect2.y = 50;
  app.stage.addChild(rect);
  app.stage.addChild(rect2);

  app.ticker.add((ticker) => {
    // if (rect.y >= 720) {
    //   rect.y -= 720 + 200;
    // }
    // rect.rotation += ticker.deltaMS;
    // rect.y += 5 * ticker.deltaTime;
    // rect.y += 0.3 * ticker.deltaMS;

    if (rect.rotation >= 2 * Math.PI) {
      rect.rotation -= 2 * Math.PI;
    }
    rect.rotation += ticker.deltaMS * ((2 * Math.PI) / 2000);

    if (rect2.x >= 1280) {
      rect2.x -= 1280 + 100;
    }
    rect2.x += (1280 / 4000) * ticker.deltaMS;
  });
}

init();
