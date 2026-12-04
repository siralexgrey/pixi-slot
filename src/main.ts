import type { Container } from "pixi.js";
import { Application, Assets } from "pixi.js";
import { LoadingScene } from "./scenes/LoadingScene";
import { GameScene } from "./scenes/GameScene";
import { IntroScene } from "./scenes/IntroScene";

const REEL = 5;
const GAP = 10;
const ROW = 3;
const SYMBOL_SIZE = 150;
const SYMBOL_PADDING = 5;
const REEL_WIDTH = SYMBOL_SIZE;
const REEL_HEIGHT = ROW * SYMBOL_SIZE;
const SYMBOLS = ["a", "k", "q", "j", "10", "skull"];
const STRIP_LENGTH = 20;

const LOADING_WIDTH = 400;
const LOADING_HEIGHT = 20;

async function init() {
  const symbolAssets = SYMBOLS.map((value) => {
    return { alias: value, src: `/assets/symbols/${value}.png` };
  });
  let currentScene: Container | undefined;

  const app = new Application();
  await app.init({
    width: 1280,
    height: 720,
    background: 0x0000ff,
  });

  const element = document.getElementById("pixi-container");
  element?.appendChild(app.canvas);

  const loadingScene = new LoadingScene({
    width: LOADING_WIDTH,
    height: LOADING_HEIGHT,
    bgColor: 0x330000,
    fgColor: 0xff0000,
    screenWidth: app.screen.width,
    screenHeight: app.screen.height,
  });

  const introScene = new IntroScene(
    "PIXI-SLOT",
    app.screen.width,
    app.screen.height,
  );

  Assets.addBundle("symbols", symbolAssets);
  switchScene(loadingScene);

  await Assets.loadBundle(
    "symbols",
    loadingScene.onProgress.bind(loadingScene),
  );
  switchScene(introScene);
  SYMBOLS.forEach((id) => {
    const texture = Assets.get(id);
    texture.source.scaleMode = "nearest";
  });
  const gameScene = new GameScene({
    columns: REEL,
    gap: GAP,
    reel: {
      width: REEL_WIDTH,
      height: REEL_HEIGHT,
      rows: ROW,
      bgColor: 0x000000,
      stripLength: STRIP_LENGTH,
      symbolOptions: {
        size: SYMBOL_SIZE,
        padding: SYMBOL_PADDING,
      },
      symbolsList: SYMBOLS,
    },
    screen: {
      width: app.screen.width,
      height: app.screen.height,
    },
  });
  switchScene(gameScene, 2000);

  app.ticker.add((ticker) => {
    gameScene.update(ticker);
  });

  function switchScene(newScene: Container, delay: number = 0) {
    setTimeout(() => {
      if (currentScene) {
        app.stage.removeChild(currentScene);
      }
      app.stage.addChild(newScene);
      currentScene = newScene;
    }, delay);
  }
}

init();
