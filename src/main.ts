import { Application, Graphics, Container, Text } from "pixi.js";

const REEL = 5;
const GAP = 10;
const ROW = 3;
const SYMBOL_SIZE = 150;
const SYMBOL_PADDING = 5;
const REEL_WIDTH = SYMBOL_SIZE;
const REEL_HEIGHT = ROW * SYMBOL_SIZE;
const SYMBOLS = ["A", "K", "Q", "J", "7", "★"];

async function init() {
  const app = new Application();
  await app.init({
    width: 1280,
    height: 720,
    background: 0x0000ff,
  });

  const element = document.getElementById("pixi-container");
  element?.appendChild(app.canvas);

  // const rect = new Graphics().rect(0, 0, 200, 200).fill(0xff0000);
  // rect.x = 540;
  // rect.y = 360;
  // const rect2 = new Graphics().rect(0, 0, 100, 100).fill(0x00ff00);
  // rect2.y = 50;
  // app.stage.addChild(rect);
  // app.stage.addChild(rect2);

  const reelArea = new Container();
  app.stage.addChild(reelArea);
  const reelAreaWidth = (REEL_WIDTH + GAP) * REEL - GAP;
  reelArea.pivot.set(reelAreaWidth / 2, REEL_HEIGHT / 2);
  reelArea.position.set(app.screen.width / 2, app.screen.height / 2);

  let rotatingSymbol: Container | undefined;

  for (let i = 0; i < REEL; i++) {
    const reelContainer = new Container();
    reelContainer.label = `reel-${i}`;
    reelContainer.position.set(i * (REEL_WIDTH + GAP), 0);
    const reel = new Graphics().rect(0, 0, REEL_WIDTH, REEL_HEIGHT).fill(0x000);
    reelContainer.addChild(reel);
    for (let j = 0; j < ROW; j++) {
      const id = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      const symbol = createSymbol(id);
      if (i === 2 && j === 1) {
        rotatingSymbol = symbol;
        rotatingSymbol.scale.set(0.9);
      }
      symbol.position.set(SYMBOL_SIZE / 2, j * SYMBOL_SIZE + SYMBOL_SIZE / 2);
      reelContainer.addChild(symbol);
    }
    reelArea.addChild(reelContainer);
  }

  app.ticker.add((ticker) => {
    // if (rect.y >= 720) {
    //   rect.y -= 720 + 200;
    // }
    // rect.rotation += ticker.deltaMS;
    // rect.y += 5 * ticker.deltaTime;
    // rect.y += 0.3 * ticker.deltaMS;
    // if (rect.rotation >= 2 * Math.PI) {
    //   rect.rotation -= 2 * Math.PI;
    // }
    // rect.rotation += ticker.deltaMS * ((2 * Math.PI) / 2000);
    // if (rect2.x >= 1280) {
    //   rect2.x -= 1280 + 100;
    // }
    // rect2.x += (1280 / 4000) * ticker.deltaMS;

    if (rotatingSymbol) {
      rotatingSymbol.rotation += 0.05 * ticker.deltaTime;
    }
  });

  // app.ticker.remove(app.render, app);
  // setInterval(() => app.render(), 1000);
}

function createSymbol(id: string): Container {
  const symbol = new Container();
  const roundRect = new Graphics()
    .roundRect(
      SYMBOL_PADDING,
      SYMBOL_PADDING,
      SYMBOL_SIZE - SYMBOL_PADDING * 2,
      SYMBOL_SIZE - SYMBOL_PADDING * 2,
      SYMBOL_SIZE / 4,
    )
    .fill(0x00ff00);
  const text = new Text({
    text: id,
    style: { fontFamily: "Arial", fontSize: 32, fill: "#ffffff" },
  });
  text.anchor.set(0.5);
  text.position.set(SYMBOL_SIZE / 2);
  symbol.addChild(roundRect);
  symbol.addChild(text);
  symbol.pivot.set(SYMBOL_SIZE / 2);
  return symbol;
}

init();
