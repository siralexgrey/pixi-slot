import type { Container } from "pixi.js";
import { Application, Assets } from "pixi.js";
import { LoadingScene } from "./scenes/LoadingScene";
import { GameScene } from "./scenes/GameScene";
import { IntroScene } from "./scenes/IntroScene";
import { wait } from "./utils/wait";
import type { SymbolId } from "./types/SymbolId";
import { getGrid } from "./utils/getGrid";

const REEL = 5;
const GAP = 10;
const ROW = 3;
const SYMBOL_SIZE = 150;
const SYMBOL_PADDING = 5;
const REEL_WIDTH = SYMBOL_SIZE;
const REEL_HEIGHT = ROW * SYMBOL_SIZE;
const SYMBOLS: SymbolId[] = ["a", "k", "q", "j", "10", "skull"];
const HIGH_SYMBOLS: SymbolId[] = ["a", "skull"];
const STRIP_LENGTH = 20;
const REEL_PADDING = 20;

const SPIN_BUTTON_WIDTH = 150;
const SPIN_BUTTON_HEIGHT = 40;
const SPIN_BUTTON_ROUND = SPIN_BUTTON_WIDTH / 4;
const SPIN_BUTTON_BGCOLOR = 0x000000;
const SPIN_BUTTON_FGCOLOR = 0xffffff;
const SPIN_BUTTON_TEXT = "SPIN!";
const SPIN_BUTTON_TEXT_ALIGN = "center";
const SPIN_BUTTON_FONT_FAMILY = "Arial";
const SPIN_BUTTON_FONT_SIZE = 24;

const STOP_BUTTON_WIDTH = 150;
const STOP_BUTTON_HEIGHT = 40;
const STOP_BUTTON_ROUND = STOP_BUTTON_WIDTH / 4;
const STOP_BUTTON_BGCOLOR = 0x000000;
const STOP_BUTTON_FGCOLOR = 0xffffff;
const STOP_BUTTON_TEXT = "STOP!";
const STOP_BUTTON_TEXT_ALIGN = "center";
const STOP_BUTTON_FONT_FAMILY = "Arial";
const STOP_BUTTON_FONT_SIZE = 24;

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
    background: 0x1b1e2b,
  });

  const element = document.getElementById("pixi-container");
  element?.appendChild(app.canvas);

  const loadingScene = new LoadingScene({
    width: LOADING_WIDTH,
    height: LOADING_HEIGHT,
    bgColor: 0x2b3042,
    fgColor: 0xd4a84b,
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
    padding: REEL_PADDING,
    reelSet: {
      columns: REEL,
      gap: GAP,
      reel: {
        width: REEL_WIDTH,
        height: REEL_HEIGHT,
        rows: ROW,
        bgColor: 0x2b3042,
        stripLength: STRIP_LENGTH,
        symbolOptions: {
          size: SYMBOL_SIZE,
          padding: SYMBOL_PADDING,
        },
        symbolsList: SYMBOLS,
        highSymbols: HIGH_SYMBOLS,
      },
    },
    spinButton: {
      width: SPIN_BUTTON_WIDTH,
      height: SPIN_BUTTON_HEIGHT,
      round: SPIN_BUTTON_ROUND,
      text: SPIN_BUTTON_TEXT,
      fontFamily: SPIN_BUTTON_FONT_FAMILY,
      fontSize: SPIN_BUTTON_FONT_SIZE,
      textAlign: SPIN_BUTTON_TEXT_ALIGN,
      bgColor: SPIN_BUTTON_BGCOLOR,
      fgColor: SPIN_BUTTON_FGCOLOR,
    },
    stopButton: {
      width: STOP_BUTTON_WIDTH,
      height: STOP_BUTTON_HEIGHT,
      round: STOP_BUTTON_ROUND,
      text: STOP_BUTTON_TEXT,
      fontFamily: STOP_BUTTON_FONT_FAMILY,
      fontSize: STOP_BUTTON_FONT_SIZE,
      textAlign: STOP_BUTTON_TEXT_ALIGN,
      bgColor: STOP_BUTTON_BGCOLOR,
      fgColor: STOP_BUTTON_FGCOLOR,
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

  function switchScene(newScene: Container, delay: number = 0): Promise<void> {
    return wait(delay).then(() => {
      if (currentScene) {
        app.stage.removeChild(currentScene);
      }
      app.stage.addChild(newScene);
      currentScene = newScene;
    });
  }
}

init();

const strips: SymbolId[][] = [
  [
    "10",
    "j",
    "10",
    "10",
    "q",
    "q",
    "skull",
    "q",
    "10",
    "10",
    "10",
    "j",
    "10",
    "q",
    "skull",
    "q",
    "10",
    "j",
    "10",
    "j",
  ],
  [
    "q",
    "a",
    "j",
    "q",
    "a",
    "j",
    "j",
    "a",
    "k",
    "a",
    "k",
    "j",
    "j",
    "q",
    "skull",
    "k",
    "j",
    "10",
    "10",
    "10",
  ],
];

console.log(getGrid(strips, [19, 19], 3));
console.log(getGrid(strips, [18, 0], 3));
